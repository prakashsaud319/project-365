#!/usr/bin/env node
// Project 365 progress CLI.
//
// Usage:
//   node src/cli.mjs              Human-readable progress report
//   node src/cli.mjs --json       Machine-readable JSON
//   node src/cli.mjs --check      Validate the log only (exit 1 on problems)
//   node src/cli.mjs --today YYYY-MM-DD   Pretend today is this date (testing)
//   node src/cli.mjs --week N             Weekly-review metrics for week N

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  parseLog,
  validateLog,
  computeStats,
  todayInTimezone,
} from "./progress.mjs";
import { weeklyMetrics } from "./metrics.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const logPath = join(root, "365-DAY-CHALLENGE", "DAILY_LOG.md");

const args = process.argv.slice(2);
const asJson = args.includes("--json");
const checkOnly = args.includes("--check");
const todayFlag = args.indexOf("--today");
const today = todayFlag >= 0 ? args[todayFlag + 1] : todayInTimezone();

let markdown;
try {
  markdown = readFileSync(logPath, "utf8");
} catch {
  console.error(`Daily log not found: ${logPath}`);
  process.exit(1);
}

const entries = parseLog(markdown);
const problems = validateLog(entries, { today });
const stats = computeStats(entries, { today });
const weekFlag = args.indexOf("--week");

if (weekFlag >= 0) {
  let metrics;
  try {
    metrics = weeklyMetrics(entries, { week: Number(args[weekFlag + 1]), today });
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
  if (asJson) {
    console.log(JSON.stringify({ metrics, problems }, null, 2));
  } else {
    console.log(`PROJECT 365 — WEEK ${metrics.week} METRICS`);
    console.log(`Period:        Days ${metrics.startDay}–${metrics.endDay} (${metrics.startDate} → ${metrics.endDate})`);
    console.log(`Logged:        ${metrics.loggedCount}/${metrics.daysInWeek} days (${metrics.loggedDays.join(", ") || "none"})`);
    console.log(`Missed:        ${metrics.missedDays.length ? metrics.missedDays.join(", ") : "none"}`);
    console.log(`Pending:       ${metrics.pendingDays.length ? metrics.pendingDays.join(", ") : "none"}`);
    console.log(`Projects:      ${metrics.projects.length}`);
    for (const project of metrics.projects) console.log(`  - ${project}`);
    console.log(`Repos touched: ${metrics.reposTouched.join(", ") || "none"}`);
    console.log(
      `Technologies:  ${metrics.technologies.map((t) => `${t.name} (${t.days}d)`).join(", ") || "none"}`,
    );
    console.log(`Cumulative:    ${metrics.cumulativeLogged}/365 (${metrics.cumulativePercent}%)`);
    if (problems.length) {
      console.log("\nLog problems:");
      for (const problem of problems) console.log(`  - ${problem}`);
    }
  }
} else if (asJson) {
  console.log(JSON.stringify({ stats, problems }, null, 2));
} else if (checkOnly) {
  if (problems.length === 0) {
    console.log(`Daily log OK — ${entries.length} entr${entries.length === 1 ? "y" : "ies"}, no problems.`);
  } else {
    console.error("Daily log problems:");
    for (const problem of problems) console.error(`  - ${problem}`);
  }
} else {
  const barWidth = 30;
  const filled =
    stats.completed === 0
      ? 0
      : Math.max(1, Math.round((stats.completed / stats.totalDays) * barWidth));
  const bar = "█".repeat(filled) + "░".repeat(barWidth - filled);

  console.log("PROJECT 365 — PROGRESS");
  console.log(`Period:        ${stats.startDate} → ${stats.endDate} (Asia/Kathmandu)`);
  console.log(`Today:         ${stats.today} (day ${stats.todayNumber} of ${stats.totalDays})`);
  console.log(`Completed:     ${stats.completed}/${stats.totalDays} days (${stats.percentComplete}%)`);
  console.log(`Progress:      [${bar}]`);
  console.log(`Current streak: ${stats.currentStreak} day${stats.currentStreak === 1 ? "" : "s"}`);
  console.log(`Longest streak: ${stats.longestStreak} day${stats.longestStreak === 1 ? "" : "s"}`);
  console.log(
    `Missed days:   ${stats.missedDays.length ? stats.missedDays.join(", ") : "none"}`,
  );
  console.log(`Logged today:  ${stats.loggedToday ? "yes" : "not yet"}`);
  if (stats.lastEntry) {
    console.log(
      `Last entry:    Day ${stats.lastEntry.day} (${stats.lastEntry.date}) — ${stats.lastEntry.project}`,
    );
  }
  if (stats.nextObjective) {
    console.log(`Next objective: ${stats.nextObjective}`);
  }
  if (problems.length) {
    console.log("\nLog problems:");
    for (const problem of problems) console.log(`  - ${problem}`);
  }
}

process.exit(problems.length ? 1 : 0);
