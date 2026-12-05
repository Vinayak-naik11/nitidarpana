'use strict';
/**
 * Nitidarpana back end - dependency-free Node.js server (Node 18+).
 *
 *  - Serves the static front end from ../frontend
 *  - Exposes a JSON API that runs the SAME rule engine the browser uses
 *    (frontend/js/engine.js is loaded with require(), so there is one source of truth).
 *
 * Privacy: the server keeps no database and does not log request bodies. Profiles sent to
 * /api/eligibility are evaluated in memory and discarded. The bundled front end still works
 * fully offline and does not call this API unless you wire it up.
 */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');

const engine = require('../frontend/js/engine.js');
const { S, F, INC, CAT, D, A, W, STATES, KB, PDB } = engine;

const FRONTEND_DIR = path.resolve(__dirname, '..', 'frontend');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const ALLOW_ORIGIN = process.env.ALLOW_ORIGIN || ''; // e.g. https://example.org ; empty = same-origin only
const MAX_BODY = 32 * 1024;
const RATE_LIMIT = Number(process.env.RATE_LIMIT) || 120; // requests per minute per IP

/* ------------------------------------------------------------------ helpers */
const RANK = { ok: 2, maybe: 1, no: 0 };
const STATE_LABEL = { ok: 'Eligible', maybe: 'Likely eligible - needs verification', no: 'Not eligible' };

const schemeId = (s) => S.indexOf(s);
const publicScheme = (s) => ({
  id: schemeId(s),
  name: s.n,
  domain: s.d,
  domainLabel: D[s.d],
  benefit: s.b,
  whoCanApply: s.e,
  documents: s.docs,
  portal: s.u,
  whyItHelps: (A[s.n] && A[s.n].w) || [],
  ifNotEligible: (A[s.n] && A[s.n].fix) || '',
});

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

/** Build a profile the same way the form does: unknown keys dropped, missing -> first option. */
function buildProfile(domain, input) {
  const fields = [...F.common, ...F[domain]];
  const profile = {};
  const given = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  for (const [id, , options] of fields) {
    let v = given[id];
    if (v === undefined || v === null || v === '') v = options.length ? options[0] : '';
    v = String(v).slice(0, 80);
    if (options.length && !options.includes(v)) {
      throw new HttpError(400, `Invalid value for "${id}". Allowed: ${options.join(' | ')}`);
    }
    profile[id] = v;
  }
  // Optional free-text field/branch (the UI lets users type their own)
  if ((domain === 'edu' || domain === 'job') && typeof given.own === 'string' && given.own.trim()) {
    profile[domain === 'edu' ? 'branch' : 'spec'] = given.own.trim().slice(0, 60);
  }
  return profile;
}

function requireDomain(d) {
  if (typeof d !== 'string' || !Object.prototype.hasOwnProperty.call(D, d)) {
    throw new HttpError(400, `"domain" must be one of: ${Object.keys(D).join(', ')}`);
  }
  return d;
}

/** Apply what-if toggles exactly like the browser (exclusive toggles cancel each other). */
function applyWhatIf(domain, profile, keys) {
  const active = new Set();
  for (const k of Array.isArray(keys) ? keys : []) {
    const w = W.find((x) => x.k === k && x.d.split(' ').includes(domain));
    if (!w) throw new HttpError(400, `Unknown what-if key "${k}" for domain "${domain}"`);
    active.add(k);
    (w.x || '').split(' ').filter(Boolean).forEach((o) => active.delete(o));
  }
  const q = { ...profile };
  W.filter((w) => w.d.split(' ').includes(domain) && active.has(w.k)).forEach((w) => w.f(q));
  return { q, active: [...active] };
}

function evaluate(domain, profile) {
  return S.filter((s) => s.d === domain)
    .map((s) => { const [state, reason] = s.f(profile); return { s, state, reason }; })
    .sort((a, b) => 'ok maybe no'.indexOf(a.state) - 'ok maybe no'.indexOf(b.state));
}

/* ------------------------------------------------------------------ route handlers */
const routes = [];
const route = (method, pattern, fn) => routes.push({ method, pattern, fn });

route('GET', '/api/health', () => ({
  status: 'ok', schemes: S.length, policyRows: PDB.length, domains: Object.keys(D),
}));

route('GET', '/api/meta', () => ({
  domains: D,
  states: STATES,
  incomeBands: INC,
  categories: CAT,
  fields: { common: F.common, ...Object.fromEntries(Object.keys(D).map((k) => [k, F[k]])) },
  whatIf: W.map((w) => ({ key: w.k, label: w.l, domains: w.d.split(' '), excludes: (w.x || '').split(' ').filter(Boolean) })),
}));

route('GET', '/api/schemes', ({ query }) => {
  const domain = query.get('domain');
  if (domain) requireDomain(domain);
  const q = (query.get('q') || '').trim().toLowerCase();
  const list = S.filter((s) => (!domain || s.d === domain) &&
    (!q || `${s.n} ${s.b} ${s.e}`.toLowerCase().includes(q))).map(publicScheme);
  return { count: list.length, schemes: list };
});

route('GET', /^\/api\/schemes\/(\d+)$/, ({ match }) => {
  const s = S[Number(match[1])];
  if (!s) throw new HttpError(404, 'Scheme not found');
  return publicScheme(s);
});

route('GET', '/api/policies', ({ query }) => {
  const j = query.get('jurisdiction') || '';
  const d = query.get('domain') || '';
  const q = (query.get('q') || '').trim().toLowerCase();
  const rows = PDB.filter((x) => (!j || x[0] === j) && (!d || x[1] === d) && (!q || x.join(' ').toLowerCase().includes(q)))
    .map((x) => ({ jurisdiction: x[0], domain: x[1], scheme: x[2], benefit: x[3], eligibilityAndTriggers: x[4], budget: x[5], portal: x[6] }));
  return {
    count: rows.length, total: PDB.length,
    jurisdictions: [...new Set(PDB.map((x) => x[0]))],
    domains: [...new Set(PDB.map((x) => x[1]))],
    policies: rows,
  };
});

route('POST', '/api/eligibility', ({ body }) => {
  const domain = requireDomain(body && body.domain);
  const profile = buildProfile(domain, body.profile);
  const rows = evaluate(domain, profile);
  const matching = rows.filter((r) => r.state !== 'no');

  const documents = [...new Set(matching.flatMap((r) => r.s.docs))];
  const portals = [...new Map(matching
    .filter((r) => /\.(gov|nic)\.in/.test(r.s.u)).map((r) => [r.s.u, r.s.n])).entries()]
    .map(([url, name]) => ({ name, url }));

  const out = {
    domain, profile,
    summary: { matching: matching.length, total: rows.length },
    results: rows.map((r) => ({ ...publicScheme(r.s), state: r.state, stateLabel: STATE_LABEL[r.state], reason: r.reason })),
    documents, portals,
    disclaimer: 'Guidance only, based on the information entered. Final eligibility and benefit amounts are decided by the department - verify on the official portal.',
  };

  if (Array.isArray(body.whatIf) && body.whatIf.length) {
    const { q, active } = applyWhatIf(domain, profile, body.whatIf);
    const after = evaluate(domain, q);
    const afterBy = new Map(after.map((r) => [r.s.n, r]));
    const changes = rows.map((r) => ({ r, a: afterBy.get(r.s.n) }))
      .filter(({ r, a }) => RANK[a.state] !== RANK[r.state])
      .map(({ r, a }) => ({
        scheme: r.s.n, before: r.state, after: a.state,
        type: RANK[a.state] > RANK[r.state] ? 'unlocked' : 'benefit_cliff', reason: a.reason,
      }));
    out.whatIf = {
      applied: active,
      unlocked: changes.filter((c) => c.type === 'unlocked').length,
      benefitCliffs: changes.filter((c) => c.type === 'benefit_cliff').length,
      changes,
    };
  }
  return out;
});

route('POST', '/api/assistant', ({ body }) => {
  const message = body && typeof body.message === 'string' ? body.message.trim().slice(0, 500) : '';
  if (!message) throw new HttpError(400, '"message" is required');
  const fraud = /\b(otp|pin|password|fraud|scam|agent)\b/i.test(message);
  const hit = fraud
    ? KB.find((k) => k[1].startsWith('Please be careful'))
    : KB.find((k) => k[0].test(message));
  const text = hit ? hit[1]
    : 'I can help with scholarships, jobs, farming and rural schemes. Tell me about yourself, for example: "I am a farmer with 2 acres."';
  return { reply: `${text} I can't guarantee approval - final decisions rest with the department.`, matched: !!hit };
});

/* ------------------------------------------------------------------ static files */
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8',
};

function serveStatic(req, res, pathname) {
  let rel;
  try { rel = decodeURIComponent(pathname); } catch { return send(res, 400, { error: 'Bad path' }); }
  if (rel.includes('\0')) return send(res, 400, { error: 'Bad path' });
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.resolve(FRONTEND_DIR, '.' + rel);
  if (file !== FRONTEND_DIR && !file.startsWith(FRONTEND_DIR + path.sep)) return send(res, 403, { error: 'Forbidden' });
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return send(res, 404, { error: 'Not found' });
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {
      'Content-Type': TYPES[ext] || 'application/octet-stream',
      'Content-Length': st.size,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

/* ------------------------------------------------------------------ plumbing */
function send(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(body);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    if (!/^application\/json/i.test(req.headers['content-type'] || '')) {
      return reject(new HttpError(415, 'Content-Type must be application/json'));
    }
    let size = 0; const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(new HttpError(413, 'Request body too large')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); }
      catch { reject(new HttpError(400, 'Invalid JSON')); }
    });
    req.on('error', reject);
  });
}

const hits = new Map();
function limited(ip) {
  const now = Date.now(); const e = hits.get(ip);
  if (!e || now - e.t > 60000) { hits.set(ip, { t: now, n: 1 }); return false; }
  return ++e.n > RATE_LIMIT;
}
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (now - v.t > 60000) hits.delete(k); }, 60000).unref();

function cors(req, res) {
  if (ALLOW_ORIGIN && req.headers.origin === ALLOW_ORIGIN) {
    res.setHeader('Access-Control-Allow-Origin', ALLOW_ORIGIN);
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Vary', 'Origin');
  }
}

const server = http.createServer(async (req, res) => {
  try {
    cors(req, res);
    const url = new URL(req.url, 'http://localhost');
    const pathname = url.pathname;
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

    if (pathname.startsWith('/api/')) {
      if (limited(req.socket.remoteAddress)) throw new HttpError(429, 'Too many requests - slow down');
      for (const r of routes) {
        const match = typeof r.pattern === 'string' ? (pathname === r.pattern ? [] : null) : pathname.match(r.pattern);
        if (!match) continue;
        if (r.method !== req.method) throw new HttpError(405, `Use ${r.method} for ${pathname}`);
        const body = req.method === 'POST' ? await readJson(req) : undefined;
        return send(res, 200, await r.fn({ query: url.searchParams, body, match }));
      }
      throw new HttpError(404, 'Unknown API endpoint');
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') throw new HttpError(405, 'Method not allowed');
    serveStatic(req, res, pathname);
  } catch (e) {
    if (e instanceof HttpError) return send(res, e.status, { error: e.message });
    console.error('Unhandled error:', e && e.message);
    send(res, 500, { error: 'Internal server error' });
  }
});

if (require.main === module) {
  server.listen(PORT, HOST, () => console.log(`Nitidarpana running at http://${HOST}:${PORT}  (${S.length} schemes, ${PDB.length} policy rows)`));
}
module.exports = server;
