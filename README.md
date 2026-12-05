# Nitidarpana – Your Vernacular Scheme Companion

A scheme finder / eligibility simulator for India (education, jobs, farming, rural, health) with a
17-language UI, document checklist, what-if simulator and a rule-based assistant.

Built during a buildathon.

**Live demo:** `https://<your-username>.github.io/nitidarpana/` (single-file version in `docs/index.html`, served with GitHub Pages)

```
nitidarpana/
├── frontend/                 static site – works by itself, even offline
│   ├── index.html            markup
│   ├── css/styles.css        all styles (light + dark theme)
│   ├── js/engine.js          shared rule engine + data: 43 schemes, eligibility rules,
│   │                         what-if rules, benefit notes, assistant KB, policy database
│   ├── js/app.js             UI: tabs, form, results, checklist, chat, policy DB, translation
│   ├── js/modules.js         v2 modules: 17 languages, guardrails, what-if, personas, assisted mode
│   └── assets/               logo + hero image (extracted from the original base64)
├── backend/
│   ├── server.js             dependency-free Node server: static hosting + JSON API
│   └── server.test.js        API tests (node:test)
├── docs/index.html           single-file standalone version (used for the GitHub Pages demo)
└── package.json
```

`frontend/js/engine.js` is the single source of truth. The browser loads it with a `<script>` tag;
the back end loads the very same file with `require()`, so the two can never disagree.

## Run

Requires Node 18+ (no `npm install` needed – there are no dependencies).

```bash
npm start            # http://127.0.0.1:3000  (front end + API)
npm test             # 9 API tests
```

Environment variables: `PORT` (3000), `HOST` (127.0.0.1), `ALLOW_ORIGIN` (enable CORS for one origin),
`RATE_LIMIT` (requests/min/IP, default 120).

You can also open `frontend/index.html` directly or serve it with any static server – no back end required.

## API

All responses are JSON. Errors look like `{"error": "message"}` with a 4xx/5xx status.

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | status and counts |
| GET | `/api/meta` | domains, states, income bands, categories, form fields per domain, what-if toggles |
| GET | `/api/schemes?domain=agr&q=pension` | list schemes (both filters optional) |
| GET | `/api/schemes/:id` | one scheme |
| GET | `/api/policies?jurisdiction=&domain=&q=` | policy database rows |
| POST | `/api/eligibility` | evaluate a profile (below) |
| POST | `/api/assistant` | `{"message": "..."}` → rule-based reply with OTP/fraud guard |

### POST /api/eligibility

```json
{
  "domain": "agr",
  "profile": { "state": "Karnataka", "inc": "Below ₹2.5 lakh", "land": "Under 2 acres", "own": "Own land" },
  "whatIf": ["nol"]
}
```

- `domain`: `edu | job | agr | rur | hlt`
- `profile`: field ids from `/api/meta`. Missing fields default to the first option (as in the form);
  invalid values return 400. For `edu`/`job` an optional `own` string overrides branch/specialisation.
- `whatIf` (optional): keys from `/api/meta` (e.g. `inc`, `nol`, `preg`, `70`).

Returns `results[]` (each scheme with `state` = `ok | maybe | no`, `reason`, benefit, documents, portal),
`documents` (deduplicated checklist), `portals` (official .gov.in links) and, when `whatIf` is given,
`whatIf.changes[]` marking each scheme as `unlocked` or `benefit_cliff`.

## Privacy notes

- The front end is offline-first and does **not** call the back end. Nothing a user types is sent to the
  API unless you wire the front end to it.
- The server stores nothing and does not log request bodies.
- Existing behaviour worth knowing: for languages other than English/Hindi/Kannada, the front end translates
  page text in the browser through Google's public translate endpoint (`translate.googleapis.com`) and caches
  results in `localStorage`. That sends interface text to Google, which sits awkwardly with the
  "Nothing you enter leaves this device" banner – consider rewording the banner or bundling more static
  translations.

## Data

Scheme amounts, rules and the policy database are sample/illustrative data. Anything marked
"[Verify…]" must be confirmed on the official portal before relying on it.
