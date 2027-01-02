import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseDate,
  dateForDay,
  dayForDate,
  parseLog,
  validateLog,
  computeStats,
} from "../src/progress.mjs";

function entry(day, date, overrides = {}) {
  return {
    day,
    date,
    fields: {
      Project: "Demo",
      "Work completed": "Built a thing",
      Technologies: "JavaScript",
      "Problems encountered": "None",
      "Solutions implemented": "Tests",
      Commit: "abc1234",
      "Next objective": "Next thing",
      ...overrides,
    },
  };
}

test("parseDate rejects overflow and malformed dates", () => {
  assert.equal(parseDate("2026-02-31"), null);
  assert.equal(parseDate("23-12-2026"), null);
  assert.ok(parseDate("2026-12-23"));
});

test("day numbers map to calendar dates across the year boundary", () => {
  assert.equal(dateForDay(1), "2026-12-23");
  assert.equal(dateForDay(9), "2026-12-31");
  assert.equal(dateForDay(10), "2027-01-01");
  assert.equal(dateForDay(365), "2027-12-22");
  assert.equal(dayForDate("2027-12-22"), 365);
  assert.equal(dayForDate("2026-12-23"), 1);
});

test("parseLog reads headings and fields", () => {
  const md = [
    "# Daily Log",
    "",
    "## Day 1 — 2026-12-23",
    "- **Project:** Project 365 tracker",
    "- **Work completed:** Built the progress CLI",
    "",
    "## Day 2 — 2026-12-24",
    "- **Project:** Drawing-to-Model Lab",
  ].join("\n");
  const entries = parseLog(md);
  assert.equal(entries.length, 2);
  assert.equal(entries[0].day, 1);
  assert.equal(entries[0].fields.Project, "Project 365 tracker");
  assert.equal(entries[1].date, "2026-12-24");
});

test("validateLog accepts a well-formed log", () => {
  const entries = [entry(1, "2026-12-23"), entry(2, "2026-12-24")];
  assert.deepEqual(validateLog(entries, { today: "2026-12-24" }), []);
});

test("validateLog flags wrong dates, duplicates, future entries and missing fields", () => {
  const wrongDate = validateLog([entry(2, "2026-12-23")], { today: "2026-12-24" });
  assert.ok(wrongDate.some((p) => p.includes("date should be 2026-12-24")));

  const duplicate = validateLog(
    [entry(1, "2026-12-23"), entry(1, "2026-12-23")],
    { today: "2026-12-24" },
  );
  assert.ok(duplicate.some((p) => p.includes("duplicate")));

  const future = validateLog([entry(5, "2026-12-27")], { today: "2026-12-24" });
  assert.ok(future.some((p) => p.includes("future")));

  const missing = validateLog([entry(1, "2026-12-23", { Commit: "" })], {
    today: "2026-12-23",
  });
  assert.ok(missing.some((p) => p.includes('missing required field "Commit"')));
});

test("computeStats reports streaks, missed days and completion", () => {
  const entries = [
    entry(1, "2026-12-23"),
    entry(2, "2026-12-24"),
    // Day 3 (2026-12-25) missed.
    entry(4, "2026-12-26"),
    entry(5, "2026-12-27"),
  ];
  const stats = computeStats(entries, { today: "2026-12-27" });
  assert.equal(stats.completed, 4);
  assert.equal(stats.percentComplete, 1.1);
  assert.deepEqual(stats.missedDays, [3]);
  assert.equal(stats.currentStreak, 2);
  assert.equal(stats.longestStreak, 2);
  assert.equal(stats.loggedToday, true);
  assert.equal(stats.nextObjective, "Next thing");
  assert.equal(stats.endDate, "2027-12-22");
});

test("today is never counted as missed before its session", () => {
  const entries = [entry(1, "2026-12-23")];
  const stats = computeStats(entries, { today: "2026-12-24" });
  assert.deepEqual(stats.missedDays, []);
  assert.equal(stats.loggedToday, false);
  // Streak still counts through yesterday while today is pending.
  assert.equal(stats.currentStreak, 1);
});

// Day 11 edge cases: stats must stay honest on malformed logs.
test("computeStats: duplicates and out-of-range days do not inflate completion", () => {
  const entries = [entry(1, "2026-12-23"), entry(1, "2026-12-23"), entry(999, "2029-01-01"), entry(0, "2026-12-22")];
  const stats = computeStats(entries, { today: "2026-12-24" });
  assert.equal(stats.completed, 1);
  assert.ok(stats.percentComplete <= 100);
});

test("computeStats: streak survives checking after the final day", () => {
  const entries = [entry(364, "2027-12-21"), entry(365, "2027-12-22")];
  const stats = computeStats(entries, { today: "2028-01-15" });
  assert.equal(stats.currentStreak, 2);
  assert.equal(stats.daysRemaining, 363);
});

test("computeStats: before Day 1 nothing is missed or completed", () => {
  const stats = computeStats([], { today: "2026-12-01" });
  assert.equal(stats.completed, 0);
  assert.deepEqual(stats.missedDays, []);
  assert.equal(stats.currentStreak, 0);
});
