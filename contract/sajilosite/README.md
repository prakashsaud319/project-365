# SajiloSite live API contract tests

Day 4 of Project 365 (2026-12-26). SajiloSite
(github.com/prakashsaud319/sajilosite, live at sajilosite.vercel.app)
is a single-file app whose climate/context features depend on five
live external APIs. Until today none had been tested end-to-end.

- `validators.mjs` — contract validators encoding exactly the fields
  `index.html` reads from each provider. Pure, no network.
- `validators.test.mjs` — unit tests, run by `npm test` / CI.
- `live-check.mjs` — manual live check against the real APIs using the
  app's exact query strings and a Mahendranagar site (28.963, 80.182).
  Deliberately not in CI: public Nominatim/Overpass are rate-limited
  and a provider outage must not redden every push.

Run: `node contract/sajilosite/live-check.mjs`

## Findings — 2026-12-26 live run

| Check | Result |
|---|---|
| Nominatim search | PASS — "Mahendranagar, Kanchanpur, Nepal" resolved to Bhimdatta, 28.9665746, 80.1785465 |
| Overpass context (500 m) | PASS — 1,392 elements: 56 roads, 1,272 buildings, 54 amenities (1 education, 5 health), 6 water, 3 green, 3 landuse |
| Live site | PASS — HTTP 200, 177,462 bytes |
| Open-Meteo forecast | NOT VERIFIED — HTTP 429 (rate-limited egress IP); not retried |
| Open-Meteo archive | NOT VERIFIED — HTTP 429; not retried |
| Open-Meteo elevation | NOT VERIFIED live — HTTP 429; contract checked against provider docs (below) |

## Bug found: elevation feature can never succeed

Open-Meteo's elevation endpoint always returns an array:
`{"elevation": [38.0, ...]}` (provider documentation,
open-meteo.com/en/docs/elevation-api). SajiloSite's `fetchElevation()`
parses it as:

```js
const arr = Array.isArray(j) ? j : (j.elevation ? [j.elevation] : null);
if (!arr || arr.length < 5) throw new Error('unexpected response');
```

`j.elevation` is already the 5-element array, so `[j.elevation]` is a
1-element array containing an array — `arr.length < 5` always throws,
the panel always shows "Unavailable", and no elevation/slope/aspect
result can ever be produced, even on a perfect API response.

Fix (one line, in sajilosite `index.html`):

```js
const arr = Array.isArray(j) ? j : (Array.isArray(j.elevation) ? j.elevation : null);
```

Status: fix identified and proven by `validators.test.mjs`
("app parser rejects the real response shape"), **not yet applied to
the sajilosite repository** — pending. When applied, flip that test
and re-run `live-check.mjs` from a non-rate-limited connection to
verify forecast/archive/elevation live.

## Why contract tests

A contract test pins the *shape* you depend on from someone else's
API. Unit tests prove your parser handles that shape; the live check
proves the provider still sends it. Splitting them keeps CI fast and
deterministic while still catching provider drift on demand.
