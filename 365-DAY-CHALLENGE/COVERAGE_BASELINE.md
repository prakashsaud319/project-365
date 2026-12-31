# Coverage baseline

Measured with `node tools/coverage-baseline.mjs [repo-dir]` (ADR-001):
Node's built-in test coverage over the files the test suite imports.
One row per measurement; never edit old rows — append new ones so
weekly reviews can diff honestly. A repo with no tests has no row,
which is itself the finding.

Target (ADR-001): extracted calculator math ≥90% line coverage, with
uncovered lines tested or justified in the note. Whole-repo % is
recorded for trend, not chased for its own sake.

| Date | Repo | Line % | Branch % | Funcs % | Tests | Note |
|---|---|---|---|---|---|---|
| 2026-12-30 | project-365 | 97.77 | 81.87 | 97.62 | 23/23 | Day 8 baseline; cli.mjs not imported by tests, so invisible to coverage |
| 2026-12-31 | sajilosite | 98.11 | 89.58 | 90.91 | 18/18 | Day 9: geo-solar math extracted to js/geo-solar.js; index.html DOM wiring not imported by tests, invisible to coverage |
