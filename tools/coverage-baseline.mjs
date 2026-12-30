#!/usr/bin/env node
// Coverage baseline runner (Week 2, Day 8 — see ADR-001).
//
// Usage: node tools/coverage-baseline.mjs [repo-dir] [--note "text"]
//
// Runs the target repo's node:test suite with built-in coverage, parses
// the table (src/coverage.mjs), and prints a JSON record plus the
// markdown row for 365-DAY-CHALLENGE/COVERAGE_BASELINE.md. Exits
// non-zero if the tests fail or no coverage report is produced — a
// broken suite must never be recorded as a baseline.

import { spawnSync } from "node:child_process";
import { basename, resolve } from "node:path";
import { parseCoverageReport, baselineRow } from "../src/coverage.mjs";

const args = process.argv.slice(2);
const noteIdx = args.indexOf("--note");
const note = noteIdx === -1 ? "" : (args[noteIdx + 1] ?? "");
const dirArg = args.find((a, i) => !a.startsWith("--") && i !== noteIdx + 1);
const dir = resolve(dirArg ?? process.cwd());

const run = spawnSync(
  process.execPath,
  ["--experimental-test-coverage", "--test"],
  { cwd: dir, encoding: "utf8" },
);
const output = `${run.stdout ?? ""}\n${run.stderr ?? ""}`;
const report = parseCoverageReport(output);
const pass = output.match(/pass (\d+)/)?.[1];
const fail = output.match(/fail (\d+)/)?.[1];

if (run.status !== 0 || !report) {
  console.error(output);
  console.error(
    `coverage-baseline: FAILED for ${dir} (exit ${run.status}, ` +
      `report ${report ? "parsed" : "missing"}) — no baseline recorded.`,
  );
  process.exit(1);
}

const date = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kathmandu",
}).format(new Date());
const record = {
  date,
  repo: basename(dir),
  tests: `${pass}/${Number(pass) + Number(fail)}`,
  total: report.total,
  files: report.files,
};
console.log(JSON.stringify(record, null, 2));
console.log(
  baselineRow({ date, repo: record.repo, report, tests: record.tests, note }),
);
