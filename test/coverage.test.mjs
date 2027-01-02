// Tests for src/coverage.mjs. The fixture is real output captured from
// `node --experimental-test-coverage --test` on this repo (Day 8,
// 2026-12-30), trimmed to the coverage table — the parser is tested
// against what Node actually emits, not an imagined format.

import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCoverageReport, baselineRow } from "../src/coverage.mjs";

const REAL_OUTPUT = `ℹ tests 20
ℹ pass 20
ℹ fail 0
ℹ start of coverage report
ℹ ---------------------------------------------------------------------
ℹ file             | line % | branch % | funcs % | uncovered lines
ℹ ---------------------------------------------------------------------
ℹ contract         |        |          |         |
ℹ  sajilosite      |        |          |         |
ℹ   validators.mjs |  99.18 |    75.86 |  100.00 | 90
ℹ src              |        |          |         |
ℹ  metrics.mjs     | 100.00 |    93.33 |  100.00 |
ℹ  progress.mjs    |  95.00 |    81.25 |   90.91 | 108-109 111 194-200
ℹ ---------------------------------------------------------------------
ℹ all files        |  97.45 |    82.78 |   97.37 |
ℹ ---------------------------------------------------------------------
ℹ end of coverage report
`;

test("parseCoverageReport reads files and total from real Node output", () => {
  const report = parseCoverageReport(REAL_OUTPUT);
  assert.equal(report.files.length, 3); // directory rows skipped
  assert.deepEqual(report.files[0], {
    file: "validators.mjs",
    line: 99.18,
    branch: 75.86,
    funcs: 100,
    uncovered: "90",
  });
  assert.equal(report.files[2].uncovered, "108-109 111 194-200");
  assert.deepEqual(report.total, {
    file: "all files",
    line: 97.45,
    branch: 82.78,
    funcs: 97.37,
    uncovered: "",
  });
});

test("parseCoverageReport returns null without a coverage report", () => {
  assert.equal(parseCoverageReport("ℹ tests 0\nℹ pass 0\n"), null);
  assert.equal(parseCoverageReport(""), null);
  assert.equal(parseCoverageReport(undefined), null);
});

test("baselineRow renders percentages and never fabricates zeros", () => {
  const report = parseCoverageReport(REAL_OUTPUT);
  assert.equal(
    baselineRow({
      date: "2026-12-30",
      repo: "project-365",
      report,
      tests: "20/20",
      note: "Day 8 baseline",
    }),
    "| 2026-12-30 | project-365 | 97.45 | 82.78 | 97.37 | 20/20 | Day 8 baseline |",
  );
  assert.equal(
    baselineRow({ date: "2026-12-30", repo: "x", report: null, tests: "0/0" }),
    "| 2026-12-30 | x | — | — | — | 0/0 |  |",
  );
});

import { parseBaselineArgs } from "../src/coverage.mjs";

test("parseBaselineArgs: repo dir without --note is not dropped (Day 9 bug)", () => {
  assert.deepEqual(parseBaselineArgs(["/tmp/sajilosite"]), {
    dir: "/tmp/sajilosite",
    note: "",
  });
});

test("parseBaselineArgs: dir and note in either order, and neither", () => {
  assert.deepEqual(parseBaselineArgs(["repo", "--note", "hi there"]), {
    dir: "repo",
    note: "hi there",
  });
  assert.deepEqual(parseBaselineArgs(["--note", "hi there", "repo"]), {
    dir: "repo",
    note: "hi there",
  });
  assert.deepEqual(parseBaselineArgs([]), { dir: null, note: "" });
});

// Day 11 edge cases.
test("baselineRow: pipes in notes are escaped, NaN percentages render as missing", () => {
  const row = baselineRow({
    date: "2027-01-02", repo: "demo",
    report: { total: { line: NaN, branch: 50, funcs: undefined } },
    tests: "1/1", note: "a | b\nsecond line",
  });
  assert.match(row, /\| — \| 50\.00 \| — \|/);
  assert.match(row, /a \\\| b second line/);
});
