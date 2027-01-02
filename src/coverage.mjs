// Project 365 — coverage report parsing (Week 2, Day 8).
//
// Week 2 turns hand-verified calculator examples into automated tests.
// ADR-001 (365-DAY-CHALLENGE/adr/) requires a recorded coverage baseline
// for every repo touched, measured the same way every time so weekly
// reviews compare like with like. Node's built-in test runner already
// emits a coverage table (`node --experimental-test-coverage --test`);
// this module parses that table into structured data. Pure functions
// only — spawning the test run lives in tools/coverage-baseline.mjs.

const NUM = /^\d+(?:\.\d+)?$/;

/**
 * Parse the coverage table from `node --experimental-test-coverage`
 * output. Returns { files, total } where each entry is
 * { file, line, branch, funcs, uncovered } with percentages as numbers.
 * Directory rows (blank percentages) and the header/separator rows are
 * skipped; the "all files" row becomes `total` (null if absent).
 * Returns null when the text contains no coverage report at all, so a
 * failed test run can never be recorded as a 0% baseline by accident.
 */
export function parseCoverageReport(text) {
  if (typeof text !== "string") return null;
  const start = text.indexOf("start of coverage report");
  if (start === -1) return null;
  const end = text.indexOf("end of coverage report", start);
  const body = end === -1 ? text.slice(start) : text.slice(start, end);

  const files = [];
  let total = null;
  for (const rawLine of body.split("\n")) {
    // Strip the reporter's "ℹ " prefix (and any other leading marks).
    const line = rawLine.replace(/^[^|]*?(?=[\w./-])/, "").trimEnd();
    if (!line.includes("|")) continue;
    const cells = line.split("|").map((c) => c.trim());
    if (cells.length < 5) continue;
    const [file, linePct, branchPct, funcsPct, uncovered] = cells;
    if (file === "file" || !NUM.test(linePct)) continue; // header / dir rows
    const entry = {
      file,
      line: Number(linePct),
      branch: NUM.test(branchPct) ? Number(branchPct) : null,
      funcs: NUM.test(funcsPct) ? Number(funcsPct) : null,
      uncovered: uncovered ?? "",
    };
    if (file === "all files") total = entry;
    else files.push(entry);
  }
  if (files.length === 0 && total === null) return null;
  return { files, total };
}

/**
 * One markdown table row for COVERAGE_BASELINE.md, e.g.
 * | 2026-12-30 | project-365 | 97.45 | 82.78 | 97.37 | 20/20 | note |
 * Percentages render with two decimals; missing values render as "—"
 * rather than a fabricated 0.
 */
export function baselineRow({ date, repo, report, tests, note = "" }) {
  const pct = (v) =>
    v === null || v === undefined || !Number.isFinite(v) ? "—" : v.toFixed(2);
  // A pipe in a note/repo would silently break the markdown table row.
  const cell = (v) => String(v ?? "").replace(/\|/g, "\\|").replace(/\s*\n\s*/g, " ");
  const t = report?.total ?? {};
  return `| ${cell(date)} | ${cell(repo)} | ${pct(t.line)} | ${pct(t.branch)} | ${pct(t.funcs)} | ${cell(tests)} | ${cell(note)} |`;
}

/**
 * Parse coverage-baseline CLI args: [repo-dir] [--note "text"].
 * Returns { dir, note } with dir null when omitted (caller defaults to
 * cwd). Day 9 bug: the original inline parsing excluded argv[0] when
 * --note was absent (noteIdx -1 made `i !== noteIdx + 1` mean i !== 0),
 * so the tool silently measured the current directory instead of the
 * repo it was pointed at — a baseline for the wrong repo.
 */
export function parseBaselineArgs(args) {
  const noteIdx = args.indexOf("--note");
  const note = noteIdx === -1 ? "" : (args[noteIdx + 1] ?? "");
  const dir =
    args.find(
      (a, i) => !a.startsWith("--") && (noteIdx === -1 || i !== noteIdx + 1),
    ) ?? null;
  return { dir, note };
}
