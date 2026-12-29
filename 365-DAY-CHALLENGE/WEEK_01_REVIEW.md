# Project 365 — Weekly Review #1 (Days 1–7, 23–29 Dec 2026)

Week 1 theme: **Audit & Truth Sprint**. Weekly challenge: establish
engineering truth across the whole account and ship the first P0 fix live.

## Verdict against the week's objectives

| Objective | Result |
|---|---|
| Engineering objective: audit baseline published | ✅ AUDIT.md — 25 public repos, P0–P3 priorities (Day 1) |
| Implementation milestone: first P0 fix live + CI | ✅ Drawing-to-Model aspect fix live, CI green (Day 2); exceeded — Sajilo Sawari MVP merged to main (Day 3), SajiloSite elevation fix + import sanitization shipped live (Days 5–6) |
| Testing milestone: SajiloSite API contract tests | ✅ Contract validators + 8 unit tests; Nominatim/Overpass verified live, Open-Meteo labelled NOT VERIFIED under 429 (Day 4), elevation shape later verified live (Day 5) |
| Learning objective: reading a codebase like an auditor | ✅ Claims-vs-code found three real gaps: stranded Sajilo branch, dead elevation feature, trusted import JSON. Teach-back still open (see below) |
| Code review + contribution verification | ✅ This review (Day 7); details below |
| Day 7 roadmap milestone: "Audit baseline + first P0 fix live; CI running" | ✅ Met |

## Metrics baseline (Day 1 audit → Day 7)

| Metric | Day 1 | Day 7 | How measured |
|---|---|---|---|
| Days logged / streak | 1/365 | 7/365, streak 7, missed 0 | `node src/cli.mjs` |
| Audited repos with tests | 6/25 | 8/25 (+ tracker) | Audit table; Sajilo-Sawari + sajilosite gained suites |
| Audited repos with CI | 2/25 | 5/25 (+ tracker) | Audit; drawing-to-model-lab, Sajilo-Sawari, sajilosite added |
| Test suites added/extended | — | drawing 27, Sajilo backend 6 pytest, sajilosite 8, project-365 20 | CI runs, all green at review |
| Live fixes verified in served code | 0 | 3 (traceToPixels, parseElevationResponse, sanitizeImport) | Fresh fetch of live sites, HTTP 200 |
| Repos touched this week | — | 4 (project-365, drawing-to-model-lab, Sajilo-Sawari, sajilosite) | `node src/cli.mjs --week 1` |

Day 30 milestone (≥5 repos with CI) is already met on count; the honest
caveat is depth — calculator math is still hand-verified only, which is
exactly Week 2's job.

## Contribution verification

GitHub contribution calendar, 23–29 Dec 2026: 3, 2, 4, 2, 2, 2, and 39
(29 Dec includes other same-day work). Every challenge day has verified
contributions; no missed days, nothing backdated. Latest CI on main is
green in all four touched repos (checked 29 Dec).

## Code review findings (this week's code)

1. **Fixed today:** weekly metrics did not exist — reviews would have been
   hand-counted. Added `src/metrics.mjs` + `node src/cli.mjs --week N`
   with 5 tests (suite 20/20). Review caught its own bug before shipping:
   technology parsing split on commas inside parentheses
   ("JavaScript (Node.js, ES modules)"); parser now tracks parenthesis
   depth, regression-tested.
2. **Pattern that worked:** extract-and-test from single-file apps
   (SajiloSite Days 5–6: pull the real function out of index.html, test it
   as-is). Week 2 reuses it on calculators.
3. **Open, honestly labelled:** interactive in-browser click-throughs for
   the Drawing builder and SajiloSite import/elevation flows remain
   NOT TESTED; Sajilo backend is merged but not deployed (live site is
   still the Sprint 1 prototype); TOURISM ONE database paused pending
   unpause + RLS; Ghar/manning clones blocked pending Prakash's approval.

## Teach-back (still open for Prakash)

Week 1's core lesson: a claim is not a system. The README said Sprint 2/3
shipped while main held a prototype; the elevation panel existed while its
parser could never succeed; esc() looked safe while import ids bypassed it.
Question to answer in his own words: *why does escaping text at render not
protect an id interpolated into an inline `onclick` handler, and what did
sanitizeImport do instead?*

## Next week

Week 2 — Testing Systems I (WEEK_02.md): calculator worked examples become
automated tests, CI widens, coverage baseline recorded.
