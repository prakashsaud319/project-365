import { test } from "node:test";
import assert from "node:assert/strict";
import {
  weekRange,
  parseCommitRef,
  parseTechnologies,
  weeklyMetrics,
  TOTAL_WEEKS,
} from "../src/metrics.mjs";

function entry(day, date, overrides = {}) {
  return {
    day,
    date,
    fields: {
      Project: "Demo",
      "Work completed": "Built a thing",
      Technologies: "JavaScript, node:test",
      "Problems encountered": "None",
      "Solutions implemented": "Tests",
      Commit: "demo abc1234",
      "Next objective": "Next thing",
      ...overrides,
    },
  };
}

test("weekRange maps weeks to day ranges and clamps the final week", () => {
  assert.deepEqual(weekRange(1), {
    week: 1, startDay: 1, endDay: 7, startDate: "2026-12-23", endDate: "2026-12-29",
  });
  assert.equal(weekRange(2).startDate, "2026-12-30");
  const last = weekRange(TOTAL_WEEKS);
  assert.equal(last.startDay, 365);
  assert.equal(last.endDay, 365);
  assert.throws(() => weekRange(0), /Week must be/);
  assert.throws(() => weekRange(TOTAL_WEEKS + 1), /Week must be/);
  assert.throws(() => weekRange(1.5), /Week must be/);
});

test("parseCommitRef handles repo+hash, bare hash and junk", () => {
  assert.deepEqual(parseCommitRef("sajilosite f1108a8"), { repo: "sajilosite", hash: "f1108a8" });
  assert.deepEqual(parseCommitRef("0019584"), { repo: null, hash: "0019584" });
  assert.equal(parseCommitRef("not a commit"), null);
  assert.equal(parseCommitRef(""), null);
});

test("parseTechnologies splits and trims", () => {
  assert.deepEqual(parseTechnologies("JavaScript, node:test , GitHub Actions"), [
    "JavaScript", "node:test", "GitHub Actions",
  ]);
  assert.deepEqual(parseTechnologies(""), []);
  assert.deepEqual(parseTechnologies("JavaScript (Node.js, ES modules), node:test"), [
    "JavaScript (Node.js, ES modules)", "node:test",
  ]);
});

test("weeklyMetrics counts logged, missed and pending days honestly", () => {
  const entries = [
    entry(1, "2026-12-23", { Project: "Tracker", Technologies: "JavaScript, Git", Commit: "project-365 0019584" }),
    entry(2, "2026-12-24", { Project: "Drawing", Technologies: "JavaScript, GitHub Actions", Commit: "drawing-to-model-lab 950dc46" }),
    // Day 3 missed.
    entry(4, "2026-12-26", { Project: "SajiloSite", Technologies: "JavaScript", Commit: "project-365 36108aa" }),
  ];
  const m = weeklyMetrics(entries, { week: 1, today: "2026-12-26" });
  assert.deepEqual(m.loggedDays, [1, 2, 4]);
  assert.deepEqual(m.missedDays, [3]);
  assert.deepEqual(m.pendingDays, [5, 6, 7]); // today (Day 4) logged; future days pending, not missed
  assert.deepEqual(m.projects, ["Tracker", "Drawing", "SajiloSite"]);
  assert.deepEqual(m.reposTouched, ["project-365", "drawing-to-model-lab"]);
  assert.equal(m.technologies[0].name, "JavaScript");
  assert.equal(m.technologies[0].days, 3);
  assert.equal(m.cumulativeLogged, 3);
  assert.equal(m.cumulativePercent, 0.8);
});

test("weeklyMetrics ignores entries outside the week for weekly counts", () => {
  const entries = [entry(1, "2026-12-23"), entry(8, "2026-12-30")];
  const m = weeklyMetrics(entries, { week: 2, today: "2026-12-30" });
  assert.deepEqual(m.loggedDays, [8]);
  assert.equal(m.cumulativeLogged, 2);
});

// Day 11 edge cases.
test("weeklyMetrics: duplicate day entries are counted once", () => {
  const dup = entry(1, "2026-12-23");
  const m = weeklyMetrics([dup, dup, entry(2, "2026-12-24")], { week: 1, today: "2026-12-25" });
  assert.deepEqual(m.loggedDays, [1, 2]);
  assert.equal(m.loggedCount, 2);
  assert.equal(m.cumulativeLogged, 2);
});

test("weeklyMetrics: final week 53 contains only Day 365", () => {
  const m = weeklyMetrics([], { week: 53, today: "2027-12-22" });
  assert.equal(m.daysInWeek, 1);
  assert.deepEqual(m.pendingDays, [365]);
  assert.deepEqual(m.missedDays, []);
});
