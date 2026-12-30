# ADR-001 — Extracting calculator math from single-file HTML apps

- **Date:** 2026-12-30 (Project 365, Day 8 — Week 2: Testing Systems I)
- **Status:** Accepted
- **Context source:** AUDIT.md (Day 1), WEEK_02.md, SajiloSite Days 5–6

## Context

The Day 1 audit found 15 single-file HTML/JS apps and only 6/25 repos
with tests. The engineering calculators are the sharpest case:
`surveying-level-book-calculator`, `earthwork-quantity-calculator` and
`manning-flow-calculator` each document hand-verified worked examples,
but none of those examples runs automatically. A wrong sign in a
levelling reduction or a prismoidal volume would ship silently — the
live site would still return HTTP 200. Correctness currently depends on
memory, which is exactly what Week 2 exists to fix.

Constraints:

- The calculators deploy as static files on Vercel. No build step, no
  bundler, no framework migration is in scope this week.
- The worked examples are the specification. Tests must reproduce the
  documented numbers, not new numbers invented to match the code.
- `manning-flow-calculator` and `ghar-design-studio` clones are blocked
  pending Prakash's approval (execution-risk check, Days 5–6), so the
  pattern must work on whichever calculator is clean first
  (surveying-level-book or earthwork, Day 9).

## Options considered

### A. Extract math into an ES module the page imports

Move pure functions into e.g. `js/level-book.mjs`; `index.html` loads
them with `<script type="module">`. Tests import the same file in Node.

- Pros: one source of truth — the tested code *is* the shipped code;
  no build step (browsers and Node both speak ES modules); the module
  boundary forces inputs/outputs to be explicit.
- Cons: touches the live page's wiring; inline `onclick` handlers that
  call global functions must be re-bound; a careless extraction can
  break a working tool.

### B. Keep math in the HTML; tests extract and evaluate it

The SajiloSite Days 5–6 pattern: tests read `index.html`, pull the
named function out, and exercise it.

- Pros: zero change to the shipped page; proven twice already.
- Cons: brittle — renaming or reformatting breaks tests for cosmetic
  reasons; only named top-level functions are reachable; the page
  stays an untestable monolith and every new test pays extraction tax.

### C. Rewrite calculators in a framework with a build pipeline

- Pros: modern tooling, component tests.
- Cons: weeks of migration for tools that already work; violates
  "improve existing projects before creating new ones"; deployment
  risk on live tools for zero user-visible gain this week. Rejected.

## Decision

**Option A is the target pattern; Option B is the transitional step**
when extraction would be too large for one day's session. Concretely,
for each calculator:

1. Extract pure math (no DOM, no globals) into `js/<domain>.mjs` with
   named exports, explicit parameters, and thrown `RangeError`s for
   physically impossible inputs instead of silent `NaN`.
2. `index.html` imports the module and keeps only rendering/input
   wiring. Behaviour must not change: same inputs, same displayed
   results, verified against the documented worked example before and
   after.
3. `test/<domain>.test.mjs` (node:test, zero dependencies) encodes:
   the documented worked example exactly, plus edge cases (zero,
   negative, huge, division guards — Day 11).
4. CI (`.github/workflows/test.yml`) runs `node --test` on push/PR —
   the same workflow shape already green in drawing-to-model-lab,
   sajilosite and this repo.
5. A coverage baseline is recorded in `COVERAGE_BASELINE.md` using
   `tools/coverage-baseline.mjs`, measured identically for every repo.

## Acceptance criteria (measurable, Week 2)

- [ ] ≥1 calculator's documented worked example runs as an automated
      test in CI (implementation milestone).
- [ ] Extracted math module ≥90% line coverage; every uncovered line
      either tested or explicitly justified in the baseline note.
      Coverage is a floor for the *math*, not a vanity target for the
      whole page — DOM wiring is verified by live check, not unit %.
- [ ] Live calculator still returns HTTP 200 and reproduces its worked
      example after extraction (checked in served code; interactive
      click-through marked NOT TESTED unless actually driven).
- [ ] Coverage baseline row recorded for every repo touched this week.
- [ ] No behaviour change: worked-example outputs identical pre/post.

## Coverage-baseline method

`node tools/coverage-baseline.mjs [repo-dir]` runs
`node --experimental-test-coverage --test` in the target repo, parses
Node's coverage table (`src/coverage.mjs`, unit-tested against real
captured output), and prints a JSON record plus the markdown row for
`COVERAGE_BASELINE.md`. It exits non-zero if tests fail or no report is
produced, so a broken suite can never be recorded as a baseline. Zero
new dependencies — Node ≥22 in CI already supports the flag.

Known limit, stated plainly: coverage only sees files the tests
import. `src/cli.mjs` in this repo is invisible to the baseline
because nothing imports it. That is a measurement boundary, not a
claim that the CLI is tested.

## Consequences

- Day 9 implements this on the first clean calculator; Day 10 repeats
  or adds site-balance CI; Day 14 reviews against the criteria above.
- If extraction breaks a live tool, revert the page wiring first and
  fall back to Option B for that repo — a tested monolith beats a
  broken module.
- Future single-file apps (Ghar, when unblocked) inherit this pattern
  instead of re-deciding it.
