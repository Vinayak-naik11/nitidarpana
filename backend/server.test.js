'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const server = require('./server.js');

let base;
before(() => new Promise((r) => server.listen(0, '127.0.0.1', () => { base = `http://127.0.0.1:${server.address().port}`; r(); })));
after(() => new Promise((r) => server.close(r)));

const post = (p, body) => fetch(base + p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

test('health + meta', async () => {
  const h = await (await fetch(base + '/api/health')).json();
  assert.equal(h.status, 'ok'); assert.ok(h.schemes > 0);
  const m = await (await fetch(base + '/api/meta')).json();
  assert.deepEqual(Object.keys(m.domains), ['edu', 'job', 'agr', 'rur', 'hlt']);
});

test('schemes list, filter and detail', async () => {
  const all = await (await fetch(base + '/api/schemes')).json();
  const agr = await (await fetch(base + '/api/schemes?domain=agr')).json();
  assert.ok(agr.count > 0 && agr.count < all.count);
  assert.ok(agr.schemes.every((s) => s.domain === 'agr'));
  const one = await (await fetch(base + '/api/schemes/' + agr.schemes[0].id)).json();
  assert.equal(one.name, agr.schemes[0].name);
  assert.equal((await fetch(base + '/api/schemes/9999')).status, 404);
  assert.equal((await fetch(base + '/api/schemes?domain=zzz')).status, 400);
});

test('eligibility: landless farmer is not eligible for PM-KISAN; landowner is', async () => {
  const run = async (land, own) => (await (await post('/api/eligibility', { domain: 'agr', profile: { land, own } })).json())
    .results.find((r) => r.name === 'PM-KISAN');
  assert.equal((await run('No land', 'Landless / Tenant')).state, 'no');
  assert.notEqual((await run('Under 2 acres', 'Own land')).state, 'no');
});

test('eligibility returns documents and portals; what-if reports changes', async () => {
  const r = await (await post('/api/eligibility', {
    domain: 'agr', profile: { land: 'Under 2 acres', own: 'Own land' }, whatIf: ['nol'],
  })).json();
  assert.ok(r.documents.length > 0 && r.portals.length > 0);
  assert.ok(r.whatIf.benefitCliffs >= 1);
  assert.ok(r.whatIf.changes.some((c) => c.scheme === 'PM-KISAN' && c.type === 'benefit_cliff'));
});

test('validation errors', async () => {
  assert.equal((await post('/api/eligibility', { domain: 'nope' })).status, 400);
  assert.equal((await post('/api/eligibility', { domain: 'agr', profile: { land: 'Huge' } })).status, 400);
  assert.equal((await post('/api/eligibility', { domain: 'agr', whatIf: ['bogus'] })).status, 400);
  const bad = await fetch(base + '/api/eligibility', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{oops' });
  assert.equal(bad.status, 400);
  assert.equal((await fetch(base + '/api/eligibility', { method: 'POST', body: '{}' })).status, 415);
  assert.equal((await fetch(base + '/api/eligibility')).status, 405);
});

test('policies filter', async () => {
  const p = await (await fetch(base + '/api/policies?q=vidyalaxmi')).json();
  assert.ok(p.count >= 1 && p.policies[0].scheme);
});

test('assistant: fraud guard and KB', async () => {
  const f = await (await post('/api/assistant', { message: 'someone asked for my OTP' })).json();
  assert.match(f.reply, /never share OTP/);
  const k = await (await post('/api/assistant', { message: 'I am a farmer' })).json();
  assert.match(k.reply, /PM-KISAN/);
  const pen = await (await post('/api/assistant', { message: 'old age pension' })).json();
  assert.match(pen.reply, /NSAP/);
  assert.equal((await post('/api/assistant', {})).status, 400);
});

test('static files and path traversal', async () => {
  const idx = await fetch(base + '/');
  assert.equal(idx.status, 200); assert.match(idx.headers.get('content-type'), /text\/html/);
  assert.match(await idx.text(), /Nitidarpana/);
  assert.equal((await fetch(base + '/js/engine.js')).status, 200);
  assert.equal((await fetch(base + '/assets/img1.webp')).headers.get('content-type'), 'image/webp');
  assert.equal((await fetch(base + '/nope.txt')).status, 404);
  const trav = await fetch(base + '/..%2fbackend%2fserver.js');
  assert.ok([403, 404].includes(trav.status));
});

test('raw path traversal is blocked (sent over a socket so the client cannot normalise it)', async () => {
  const net = require('node:net');
  const raw = (target) => new Promise((resolve) => {
    const c = net.connect(server.address().port, '127.0.0.1', () => c.write(`GET ${target} HTTP/1.1\r\nHost: x\r\nConnection: close\r\n\r\n`));
    let d = ''; c.on('data', (x) => (d += x)); c.on('end', () => resolve(d));
  });
  for (const t of ['/%2e%2e/backend/server.js', '/../backend/server.js', '/..%2fbackend%2fserver.js', '/%00']) {
    const res = await raw(t);
    assert.doesNotMatch(res, /require\('node:http'\)/, 'leaked server source for ' + t);
    assert.match(res, /^HTTP\/1\.1 (400|403|404)/, 'unexpected status for ' + t);
  }
});
