// Project 365 — weekly metrics.
//
// Derives measurable weekly-review numbers from the parsed daily log:
// days logged/missed in the week, projects touched, technologies used,
// and commit references. Pure functions over parseLog() entries so the
// weekly review is computed from the same source of truth as progress,
// never hand-counted. Missed days only count once their date has passed
// (today is never "missed" before its session runs).

import { dateForDay, dayForDate, TOTAL_DAYS } from "./progress.mjs";

export const DAYS_PER_WEEK = 7;
export const TOTAL_WEEKS = Math.ceil(TOTAL_DAYS / DAYS_PER_WEEK); // 53 (Day 365 alone)

/** Day-number range for a 1-based week, clamped to the challenge. */
export function weekRange(week) {
  if (!Number.isInteger(week) || week < 1 || week > TOTAL_WEEKS) {
    throw new Error(`Week must be an integer 1–${TOTAL_WEEKS}, got: ${week}`);
  }
  const startDay = (week - 1) * DAYS_PER_WEEK + 1;
  const endDay = Math.min(startDay + DAYS_PER_WEEK - 1, TOTAL_DAYS);
  return { week, startDay, endDay, startDate: dateForDay(startDay), endDate: dateForDay(endDay) };
}

/** Parse a log "Commit" field: "<repo> <hash>" or a bare "<hash>". */
export function parseCommitRef(text) {
  const tokens = String(text ?? "").trim().split(/\s+/).filter(Boolean);
  const hash = tokens[tokens.length - 1] ?? "";
  if (!/^[0-9a-f]{7,40}$/i.test(hash)) return null;
  return { repo: tokens.length > 1 ? tokens.slice(0, -1).join(" ") : null, hash };
}

/** Split a log "Technologies" field into individual technology names.
 *  Commas inside parentheses do not split: "JavaScript (Node.js, ES modules),
 *  node:test" is two technologies, not three. */
export function parseTechnologies(text) {
  const parts = [];
  let depth = 0;
  let current = "";
  for (const char of String(text ?? "")) {
    if (char === "(") depth += 1;
    if (char === ")") depth = Math.max(0, depth - 1);
    if (char === "," && depth === 0) {
      parts.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  parts.push(current);
  return parts.map((t) => t.trim()).filter(Boolean);
}

/**
 * Weekly metrics as of `today` (YYYY-MM-DD).
 * Returns counts plus the underlying lists so a review can cite them.
 */
export function weeklyMetrics(entries, { week, today }) {
  if (!today) throw new Error("weeklyMetrics requires a `today` date");
  const range = weekRange(week);
  const todayNumber = dayForDate(today);
  // One entry per day: duplicates (flagged by validateLog) must not
  // double-count technologies, commits or logged days in a review.
  const byDay = new Map();
  for (const e of entries) {
    if (e.day >= range.startDay && e.day <= range.endDay && !byDay.has(e.day)) {
      byDay.set(e.day, e);
    }
  }
  const inWeek = [...byDay.values()].sort((a, b) => a.day - b.day);
  const logged = new Set(inWeek.map((e) => e.day));

  const missedDays = [];
  const pendingDays = [];
  for (let day = range.startDay; day <= range.endDay; day += 1) {
    if (logged.has(day)) continue;
    if (day < todayNumber) missedDays.push(day);
    else pendingDays.push(day);
  }

  const projects = [...new Set(inWeek.map((e) => e.fields.Project).filter(Boolean))];

  const technologyCounts = new Map();
  for (const entry of inWeek) {
    for (const tech of parseTechnologies(entry.fields.Technologies)) {
      technologyCounts.set(tech, (technologyCounts.get(tech) ?? 0) + 1);
    }
  }
  const technologies = [...technologyCounts.entries()]
    .map(([name, days]) => ({ name, days }))
    .sort((a, b) => b.days - a.days || a.name.localeCompare(b.name));

  const commits = inWeek
    .map((e) => ({ day: e.day, ...parseCommitRef(e.fields.Commit) }))
    .filter((c) => c.hash);
  const reposTouched = [...new Set(commits.map((c) => c.repo).filter(Boolean))];

  const cumulativeLogged = new Set(
    entries.map((e) => e.day).filter((d) => d >= 1 && d <= range.endDay),
  ).size;

  return {
    ...range,
    today,
    daysInWeek: range.endDay - range.startDay + 1,
    loggedDays: inWeek.map((e) => e.day),
    loggedCount: inWeek.length,
    missedDays,
    pendingDays,
    projects,
    technologies,
    commits,
    reposTouched,
    cumulativeLogged,
    cumulativePercent: Math.round((cumulativeLogged / TOTAL_DAYS) * 1000) / 10,
  };
}
