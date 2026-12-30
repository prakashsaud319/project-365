# Project 365 — Daily Log

Official record of the 365-day challenge: **23 Dec 2026 → 22 Dec 2027**,
Asia/Kathmandu. One entry per day. Missed days are recorded honestly —
never backfilled, never backdated.

Entry format (validated by `npm run check`):

```markdown
## Day N — YYYY-MM-DD
- **Project:** ...
- **Work completed:** ...
- **Technologies:** ...
- **Problems encountered:** ...
- **Solutions implemented:** ...
- **Commit:** <repo> <hash>
- **Next objective:** ...
```

---

## Day 1 — 2026-12-23
- **Project:** Project 365 tracker (this repository)
- **Work completed:** Activated Project 365. Inspected the GitHub account and inventoried 25 public + 1 private repositories with their known open gaps. Created this tracking repository with the 12-month roadmap (adapted to existing skills and projects), Week 1 plan, and project inventory. Built the progress engine and CLI (`src/progress.mjs`, `src/cli.mjs`) that parses this log, validates it against the challenge rules, and reports completion, streaks and missed days. Added a test suite and GitHub Actions CI. Then, at Prakash's direction, completed a full source-code audit of all 25 public repositories (AUDIT.md: functionality, stack, completion status, bugs, gaps, P0–P3 priorities) and upgraded the challenge to Advanced Engineering Mode with a detailed 52-week/365-day roadmap (ROADMAP_365.md), measurable milestones, weekly challenges, monthly deliverables, and an engineering standard (ENGINEERING_STANDARD.md).
- **Technologies:** JavaScript (Node.js, ES modules), node:test, Git, GitHub Actions, Markdown
- **Problems encountered:** The generic Month 1 plan (beginner HTML/CSS) does not match reality — flagships like TOURISM ONE and Sajilo Sawari already exist, with real open gaps. Also, a daily log entry cannot contain the hash of the commit that creates it.
- **Solutions implemented:** Rewrote Month 1 as "foundations, hardened": close known gaps in existing projects while building testing/Git/Python discipline. Log entry references the Day 1 feature commit and is itself committed right after it.
- **Commit:** project-365 0019584
- **Next objective:** Day 2 — Drawing-to-Model Lab: publish the fixed aspect-ratio bug, verify the live builder, enable real CI.

## Day 2 — 2026-12-24
- **Project:** Drawing-to-Model Lab (drawing-to-model-lab)
- **Work completed:** Published the plan-trace aspect-ratio fix that had been sitting uncommitted since 18 Dec. Traced points are normalised 0..1 over the plan image, but both axes were converted by the same factor, so on a non-square export (e.g. 1600×900) the house depth was stretched — a square trace became a square house. Added `traceToPixels(points, aspect)` in builder-core.js scaling y by image aspect (height/width) and wired builder.js to pass the real image dimensions. Also fixed window rows: three rows previously poked through the slab above; rows now share the 25%–85% band of floor height. Added two regression tests (landscape trace 70%×70% at 12 m known width → 6.75 m depth; three window rows stay below the slab). Added real CI: GitHub Actions running `npm run check` + `npm test` on push and pull requests. Verified the live builder auto-deployed the fix (traceToPixels present in served builder-core.js, builder.html HTTP 200); interactive in-browser tracing marked NOT TESTED.
- **Technologies:** JavaScript (ES modules), node:test, GitHub Actions, Vercel
- **Problems encountered:** Push was rejected — remote main (0698a4e) contained the same tree as the local base commit (cdbc2f5) under a different hash, so histories had diverged despite identical content. Also the fix had been live-broken for six days because it existed only as uncommitted changes in one clone.
- **Solutions implemented:** Verified the two trees were byte-identical (`git diff` empty), rebased the fix commit onto origin/main (duplicate base skipped automatically), re-ran tests, pushed cleanly. CI now guards every future push so a fix cannot silently sit unpublished again.
- **Commit:** drawing-to-model-lab 950dc46
- **Next objective:** Day 3 — Sajilo Sawari repo-truth sprint: locate Sprint 2/3 code or correct the README claims; system architecture doc.

## Day 3 — 2026-12-25
- **Project:** Sajilo Sawari (Sajilo-Sawari)
- **Work completed:** Repo-truth sprint. Located the missing Sprint 2/3 code: the full-stack MVP (FastAPI + SQLAlchemy + Alembic, passenger/driver/admin flows, revocable sessions, OTP throttling, server-verified Khalti/eSewa integration code, 6 backend tests) existed only on the unmerged `codex/full-stack-mvp` branch (3 commits, 13 Dec), while `main`, the README sprint board and the live site presented the Sprint 1 simulated prototype with Sprint 2/3 marked shipped. Verified the branch fresh in a clean virtualenv before touching main: 6/6 pytest passed, frontend JS syntax OK, compileall OK, `/api/health` and `/api/capabilities` smoke checks returned 200 with honest states (development OTP, cash only, gateways not configured). Merged the branch into `main` (merge commit 076aaad, `index.html` unchanged), added GitHub Actions CI (pytest + JS syntax + compileall on push/PR), pinned `vercel.json` framework to `null` so the static prototype deploy is not hijacked by Python/FastAPI detection, and updated README/PROJECT_STATUS with the merge, the live-prototype link and the explicit not-deployed status. CI run green; live site re-checked HTTP 200, same Sprint 1 prototype. Backend deployment, live SMS, live payments and pilot remain NOT TESTED / not done.
- **Technologies:** Python 3.12, FastAPI, SQLAlchemy, Alembic, pytest, GitHub Actions, Vercel, Git branch archaeology
- **Problems encountered:** The README claims were ahead of `main` but not invented — the code was real, just stranded on a branch nobody had merged, so the public repo and live site contradicted the sprint board. Merging also created a deployment risk: adding `pyproject.toml` + `app/` to `main` could make Vercel switch from static hosting to Python detection and break the live prototype.
- **Solutions implemented:** Verified before merging (fresh venv, full test suite, API smoke), merged with an explanatory merge commit rather than rewriting history, added CI so the suite guards `main` from now on, and pinned the Vercel framework to `null` to keep the prototype deploy static. Docs now state plainly: prototype live and simulated, MVP on main but local-only.
- **Commit:** Sajilo-Sawari cc36ea5
- **Next objective:** Day 4 — SajiloSite: contract-test live Open-Meteo/Overpass/Nominatim APIs; fix or honestly label failures.

## Day 4 — 2026-12-26
- **Project:** SajiloSite (sajilosite) — API contract tests in project-365
- **Work completed:** Contract-tested SajiloSite's five live external APIs end-to-end for the first time, using the app's exact query strings against a Mahendranagar site (28.963, 80.182). Built `contract/sajilosite/` in project-365: pure contract validators encoding exactly the fields index.html reads from Nominatim, Open-Meteo forecast/archive/elevation and Overpass, 8 unit tests (suite now 15/15), and a manual live-check runner deliberately kept out of CI because public Nominatim/Overpass are rate-limited. Live results: Nominatim PASS (Mahendranagar resolved to Bhimdatta, 28.9665746, 80.1785465); Overpass PASS (1,392 elements within 500 m — 56 roads, 1,272 buildings, 54 amenities); live site HTTP 200. Found a real bug: Open-Meteo elevation always returns `{"elevation":[...]}`, but fetchElevation() wraps it again (`[j.elevation]`), producing a 1-element array that always fails the length<5 check — the elevation/slope/aspect feature can never succeed. One-line fix documented and proven by test, not yet applied to the sajilosite repo.
- **Technologies:** JavaScript (Node.js, ES modules), node:test, Nominatim, Overpass QL, Open-Meteo, contract testing
- **Problems encountered:** All three Open-Meteo endpoints returned HTTP 429 from this egress IP, so forecast/archive/elevation could not be verified live today and were not retried (rate-limit hard stop). The elevation contract was instead verified against the provider's documentation.
- **Solutions implemented:** Split deterministic contract validation (unit-tested, CI) from live verification (manual runner), labelled the three Open-Meteo checks NOT VERIFIED rather than claiming success, and recorded the elevation bug with its exact fix so it can be applied and re-verified from a non-rate-limited connection.
- **Commit:** project-365 36108aa
- **Next objective:** Day 5 — Ghar Design Studio: README live link; extract plan/cost math into a tested module. Also apply the SajiloSite elevation one-line fix when the sajilosite repo is next opened.

## Day 5 — 2026-12-27
- **Project:** SajiloSite (sajilosite) — elevation bug fix; Ghar Design Studio deferred
- **Work completed:** Applied the elevation-parser fix found by Day 4's contract tests. Open-Meteo returns `{"elevation":[...]}` for multi-point queries, but fetchElevation() wrapped that array in another array (`[j.elevation]`), so the length check always failed and the DEM elevation/slope/aspect panel could never load. Extracted the parsing into a named `parseElevationResponse()` function in index.html (array passthrough, `j.elevation` array, single-number wrap, null on malformed — never substitute fake values), added `tests/elevation-parse.test.mjs` (4 regression tests that extract and exercise the real function from index.html), and added GitHub Actions CI running the tests on push/PR — sajilosite previously had neither tests nor CI. Verified the live API shape directly (Mahendranagar 5-point sample returned `[222, 222, 219, 219, 221]`), CI run green, and the live site at sajilosite.vercel.app auto-deployed the fix (HTTP 200, `parseElevationResponse` present in served HTML). Interactive in-browser click-through of the elevation button: NOT TESTED this run.
- **Technologies:** JavaScript, node:test, GitHub Actions, Open-Meteo Elevation API, Vercel
- **Problems encountered:** The planned Day 5 work (Ghar Design Studio README live link + tested plan/cost math) could not proceed: the fresh clone of ghar-design-studio tripped an automated execution-risk check in the agent environment, which forbids running code or git inside it until Prakash approves. The Ghar task is deferred, not dropped — it returns as Day 6's objective pending his go-ahead. Also `node --test tests/` fails to discover tests on Node 24 in this environment; CI uses the explicit `tests/*.test.mjs` glob.
- **Solutions implemented:** Pivoted to the other queued P0 item (the SajiloSite elevation fix, already documented with its exact patch on Day 4) so the day still produced genuine, verified work in an existing project instead of a filler commit.
- **Commit:** sajilosite c32a5c1
- **Next objective:** Day 6 — Ghar Design Studio (README live link + extract plan/cost math into a tested module) once Prakash approves working in that repo; fallback: javascript-learning tested module per Week 1 plan.

## Day 6 — 2026-12-28
- **Project:** SajiloSite (sajilosite) — import security hardening; Ghar/TOURISM ONE still blocked
- **Work completed:** Security review of SajiloSite's innerHTML surface (audit item: "28 innerHTML uses need review"). The esc() helper was already correct, but imported project JSON was trusted: concepts, bubbles and boardCfg were taken raw from the file, so a crafted import could inject script through ids interpolated into inline onclick handlers (e.g. a bubble id of `');alert(1);//`), through the board background style value, or through numeric fields rendered into value attributes. Added sanitizeImport() at the import boundary: every response/shape/bubble id is regenerated with links remapped (dangling links dropped), enums and style values are whitelisted (board size/orient/template/bg, bubble category, link strength), numbers are coerced and clamped (coordinates, radius, margin), boundary points are validated as numeric pairs, and sun date/time patterns are enforced. Free text is preserved verbatim and escaped at render. Also escaped the remaining untrusted render sinks (site boundaries/north, map and sun coordinates, road width, board margin/size/orient/bg, climate date range, DEM aspect compass, bubble link strength). Added tests/import-sanitize.test.mjs (4 tests exercising the real functions extracted from index.html, including a crafted-payload case and a legitimate-export case); suite now 8/8. CI green; live site auto-deployed the fix (HTTP 200, sanitizeImport present in served HTML). Interactive in-browser import click-through: NOT TESTED this run.
- **Technologies:** JavaScript, node:test, GitHub Actions, Vercel, input validation / XSS defence
- **Problems encountered:** Both planned Day 6 routes were blocked: Ghar Design Studio still awaits Prakash's approval to work in that clone (execution-risk check, Day 5), and TOURISM ONE's Supabase database is paused pending his unpause + RLS fix, so live sign-up verification cannot run. A fresh clone of manning-flow-calculator (the audit's "convert hand-verified examples to tests" win) tripped the same execution-risk check, so no code/git was run inside it.
- **Solutions implemented:** Pivoted to the audit's SajiloSite security item in the existing trusted clone instead of a filler commit — same pattern as Day 5. Defence in depth: sanitize at the trust boundary (import) plus escape at render, rather than relying on either alone. Note esc() alone cannot protect inline onclick id arguments, because the browser decodes HTML entities before parsing the handler — regenerating ids is what closes that hole.
- **Commit:** sajilosite f1108a8
- **Next objective:** Day 7 — Weekly review #1: code review, contribution verification, metrics baseline vs Day 7 milestone, Week 2 plan (WEEK_02.md). Ghar and TOURISM ONE return whenever Prakash approves/unpauses.

## Day 7 — 2026-12-29
- **Project:** Project 365 tracker (this repository) — Weekly review #1
- **Work completed:** Closed Week 1 (Audit & Truth Sprint) with a measured review instead of a hand-counted one. Built `src/metrics.mjs`: pure functions deriving weekly logged/missed/pending days, projects touched, technology frequency and commit references from this log, exposed as `node src/cli.mjs --week N` (human + JSON). Added 5 tests (suite 20/20). Wrote WEEK_01_REVIEW.md: Day 7 milestone met (audit baseline published, first P0 fix live, CI running — exceeded, with three live fixes verified in served code); metrics baseline moved from Day 1 (repos with tests 6/25 → 8/25, repos with CI 2/25 → 5/25, plus this tracker); contribution calendar verified for 23–29 Dec (3, 2, 4, 2, 2, 2, 39 — the 29th includes other same-day work), no missed days, latest CI green in all four touched repos. Wrote WEEK_02.md (Testing Systems I: calculator worked examples become automated tests, coverage baseline; Ghar/manning still blocked pending Prakash's approval, TOURISM ONE pending Supabase unpause + RLS).
- **Technologies:** JavaScript (Node.js, ES modules), node:test, GitHub Actions, GitHub GraphQL contribution calendar
- **Problems encountered:** Code review of the new metrics module caught its own bug before shipping: splitting the Technologies field on every comma broke entries like "JavaScript (Node.js, ES modules)" into fragments, corrupting the frequency counts the review relies on.
- **Solutions implemented:** Parser now tracks parenthesis depth and only splits on top-level commas, with a regression test. Same principle as the whole week: verify the measurement before trusting the conclusion.
- **Commit:** project-365 dd40f30
- **Next objective:** Day 8 — Week 2 design: ADR for extracting calculator math from single-file apps (pattern proven on SajiloSite Days 5–6), acceptance criteria, coverage-baseline method. Ghar jumps the queue if Prakash approves that clone.

## Day 8 — 2026-12-30
- **Project:** Project 365 tracker (this repository) — Week 2 design
- **Work completed:** Opened Week 2 (Testing Systems I) with the design decision the rest of the week implements. Wrote ADR-001 (`365-DAY-CHALLENGE/adr/ADR-001-extracting-calculator-math.md`): how hand-verified calculator examples become automated tests. Compared three options — extract pure math into an ES module the page imports, keep math in the HTML and extract it in tests (the SajiloSite Days 5–6 pattern), or framework rewrite — and chose module extraction as the target pattern with extract-from-HTML as the transitional step, because the tested code should be the shipped code and no build step is needed. Defined measurable acceptance criteria (≥1 calculator worked example in CI, extracted math ≥90% line coverage, live tool unchanged, baseline row per touched repo). Shipped the measurement half the same day instead of leaving it as prose: `src/coverage.mjs` parses Node's built-in coverage table, `tools/coverage-baseline.mjs` runs any repo's suite and emits the baseline row (exiting non-zero on failure so a broken suite is never recorded as a baseline), 3 tests against real captured Node output (suite 23/23), `npm run coverage` script, and the first recorded baseline in COVERAGE_BASELINE.md: project-365 at 97.77% line / 81.87% branch / 97.62% functions.
- **Technologies:** JavaScript (Node.js, ES modules), node:test, Node built-in test coverage, ADR (architecture decision record), GitHub Actions
- **Problems encountered:** Coverage only sees files the tests import — `src/cli.mjs` is invisible to the baseline because nothing imports it, so the headline 97.77% does not mean the CLI is tested. Also the coverage table mixes directory rows (blank percentages) with file rows, which a naive parser would record as 0%.
- **Solutions implemented:** Stated the measurement boundary plainly in both the ADR and the baseline note instead of letting the percentage overclaim; parser skips directory/header rows, returns null when no report exists, and the runner refuses to emit a baseline when tests fail. Same principle as Week 1: verify the measurement before trusting the conclusion.
- **Commit:** project-365 da7d097
- **Next objective:** Day 9 — implement ADR-001 on the first clean calculator (surveying-level-book or earthwork): extract math to `js/<domain>.mjs`, automate its documented worked example, add CI, record its coverage baseline. Ghar still jumps the queue if Prakash approves that clone.
