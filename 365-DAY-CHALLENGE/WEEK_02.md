# Project 365 — Week 2: Testing Systems I (Days 8–14)

Weekly challenge: turn hand-verified calculator cases into automated tests
and widen CI, so correctness stops depending on memory. Implementation
milestone: at least one calculator's worked examples running as tests in
CI. Testing milestone: coverage baseline recorded for every repo touched.
Learning objective: extracting pure logic from single-file HTML apps so it
can be tested without a browser. Code review + contribution verification:
Day 14.

Baseline entering Week 2 (measured Day 7, see WEEK_01_REVIEW.md): repos
with tests 8/25 audited repos (+ project-365 tracker), repos with CI
5/25 (+ tracker). Day 30 milestone: ≥5 repos with CI — already met on
count; Week 2 makes it meaningful by adding calculator math, not just
workflows.

Blocked items carried in (need Prakash, not code): ghar-design-studio and
manning-flow-calculator clones await his approval after an automated
execution-risk check (Days 5–6); TOURISM ONE Supabase unpause + RLS. If
approval lands, Ghar README live link + tested plan/cost math jumps the
queue as the next P0. Until then, do not run code/git inside those clones.

| Day | Date | Task |
|---|---|---|
| 8 | Wed 30 Dec 2026 | Design: ADR for extracting calculator math from single-file apps (pure module + test harness pattern proven on SajiloSite Days 5–6); acceptance criteria + coverage-baseline method |
| 9 | Thu 31 Dec 2026 | Implement pattern on first calculator (surveying-level-book or earthwork, whichever clone is clean): extract math, automate its documented worked example |
| 10 | Fri 1 Jan 2027 | Second calculator or site-balance CI (5 existing tests, no CI yet); keep commits small |
| 11 | Sat 2 Jan 2027 | Testing milestone: edge-case tests (zero/negative/huge inputs, division guards) for the week's modules; fix failures |
| 12 | Sun 3 Jan 2027 | Security + performance review of the week's changes (innerHTML sinks, input validation); fix highest-risk finding |
| 13 | Mon 4 Jan 2027 | Deploy/verify live, README live links for touched repos, architecture notes + teach-back summary |
| 14 | Tue 5 Jan 2027 | Weekly review #2: `node src/cli.mjs --week 2`, code review, contribution verification, metrics vs baseline, Week 3 plan |
