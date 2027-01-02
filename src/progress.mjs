// Project 365 — progress engine.
//
// Parses 365-DAY-CHALLENGE/DAILY_LOG.md, validates it against the
// challenge rules (sequential days, correct calendar dates, required
// fields, no duplicates, no future entries) and computes streaks,
// missed days and completion. Pure functions, no dependencies, so the
// same code can power the CLI today and a dashboard later.

export const START_DATE = "2026-12-23";
export const TOTAL_DAYS = 365;
export const TIMEZONE = "Asia/Kathmandu";

const REQUIRED_FIELDS = [
  "Project",
  "Work completed",
  "Technologies",
  "Problems encountered",
  "Solutions implemented",
  "Commit",
  "Next objective",
];

const DAY_MS = 24 * 60 * 60 * 1000;

/** Parse a YYYY-MM-DD date as UTC midnight. Returns null when invalid. */
export function parseDate(text) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(text).trim());
  if (!match) return null;
  const [, y, m, d] = match.map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  // Reject overflow dates such as 2026-02-31.
  if (
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== m - 1 ||
    date.getUTCDate() !== d
  ) {
    return null;
  }
  return date;
}

export function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

export function addDays(dateText, days) {
  const date = parseDate(dateText);
  if (!date) throw new Error(`Invalid date: ${dateText}`);
  return formatDate(new Date(date.getTime() + days * DAY_MS));
}

/** Calendar date (YYYY-MM-DD) of challenge day N (1-based). */
export function dateForDay(day, startDate = START_DATE) {
  return addDays(startDate, day - 1);
}

/** Challenge day number for a calendar date (1-based, may be <= 0). */
export function dayForDate(dateText, startDate = START_DATE) {
  const date = parseDate(dateText);
  const start = parseDate(startDate);
  if (!date || !start) throw new Error(`Invalid date: ${dateText}`);
  return Math.round((date.getTime() - start.getTime()) / DAY_MS) + 1;
}

/**
 * Parse the daily log markdown into entries.
 * Entry shape: { day, date, fields: { [label]: value } }
 * Headings look like:  ## Day 1 — 2026-12-23
 * Fields look like:    - **Project:** Project 365 tracker
 */
export function parseLog(markdown) {
  const entries = [];
  let current = null;
  for (const line of String(markdown).split(/\r?\n/)) {
    const heading = /^##\s+Day\s+(\d+)\s*[—–-]\s*(\d{4}-\d{2}-\d{2})\s*$/.exec(line);
    if (heading) {
      current = { day: Number(heading[1]), date: heading[2], fields: {} };
      entries.push(current);
      continue;
    }
    if (!current) continue;
    const field = /^-\s+\*\*([^*]+):\*\*\s*(.*)$/.exec(line);
    if (field) {
      current.fields[field[1].trim()] = field[2].trim();
    }
  }
  return entries;
}

/**
 * Validate entries against the challenge rules.
 * Returns an array of human-readable problems (empty = valid).
 */
export function validateLog(entries, { startDate = START_DATE, today = null } = {}) {
  const problems = [];
  const seenDays = new Set();
  const seenDates = new Set();

  entries.forEach((entry, index) => {
    const label = `Day ${entry.day} (${entry.date})`;

    if (seenDays.has(entry.day)) problems.push(`${label}: duplicate day number`);
    seenDays.add(entry.day);
    if (seenDates.has(entry.date)) problems.push(`${label}: duplicate date`);
    seenDates.add(entry.date);

    if (entry.day < 1 || entry.day > TOTAL_DAYS) {
      problems.push(`${label}: day number outside 1–${TOTAL_DAYS}`);
    }
    if (!parseDate(entry.date)) {
      problems.push(`${label}: invalid calendar date`);
    } else {
      const expected = dateForDay(entry.day, startDate);
      if (entry.date !== expected) {
        problems.push(`${label}: date should be ${expected} for day ${entry.day}`);
      }
      if (today && entry.date > today) {
        problems.push(`${label}: entry is dated in the future (today is ${today})`);
      }
    }

    // Entries must be in chronological order in the file.
    if (index > 0 && entry.day <= entries[index - 1].day) {
      problems.push(`${label}: entries are not in increasing day order`);
    }

    for (const field of REQUIRED_FIELDS) {
      if (!entry.fields[field]) {
        problems.push(`${label}: missing required field "${field}"`);
      }
    }
  });

  return problems;
}

/**
 * Compute progress statistics as of `today` (YYYY-MM-DD).
 * A day counts as missed when its calendar date has passed with no entry.
 * Today itself is never counted as missed — the session may still happen.
 */
export function computeStats(entries, { startDate = START_DATE, today } = {}) {
  if (!today) throw new Error("computeStats requires a `today` date");
  // Only real challenge days count: duplicate or out-of-range entries
  // (which validateLog flags) must not inflate completion past 100%.
  const loggedDays = new Set(
    entries.map((e) => e.day).filter((d) => Number.isInteger(d) && d >= 1 && d <= TOTAL_DAYS),
  );
  const todayNumber = dayForDate(today, startDate);

  const missedDays = [];
  for (let day = 1; day < Math.min(todayNumber, TOTAL_DAYS + 1); day += 1) {
    if (!loggedDays.has(day)) missedDays.push(day);
  }

  // Longest run of consecutive logged days.
  let longestStreak = 0;
  let run = 0;
  for (let day = 1; day <= TOTAL_DAYS; day += 1) {
    run = loggedDays.has(day) ? run + 1 : 0;
    longestStreak = Math.max(longestStreak, run);
  }

  // Current streak: consecutive logged days ending today, or yesterday
  // if today's session has not happened yet.
  let currentStreak = 0;
  // Clamp to the challenge end so checking after Day 365 still reports
  // the finishing streak instead of 0.
  let cursor = Math.min(
    loggedDays.has(todayNumber) ? todayNumber : todayNumber - 1,
    TOTAL_DAYS,
  );
  while (cursor >= 1 && loggedDays.has(cursor)) {
    currentStreak += 1;
    cursor -= 1;
  }

  const completed = loggedDays.size;
  const last = entries.length ? entries[entries.length - 1] : null;

  return {
    startDate,
    endDate: dateForDay(TOTAL_DAYS, startDate),
    today,
    todayNumber,
    completed,
    totalDays: TOTAL_DAYS,
    percentComplete: Math.round((completed / TOTAL_DAYS) * 1000) / 10,
    daysRemaining: Math.max(TOTAL_DAYS - completed, 0),
    missedDays,
    currentStreak,
    longestStreak,
    loggedToday: loggedDays.has(todayNumber),
    lastEntry: last
      ? { day: last.day, date: last.date, project: last.fields.Project ?? null }
      : null,
    nextObjective: last?.fields["Next objective"] ?? null,
  };
}

/** Today's calendar date in the challenge timezone. */
export function todayInTimezone(timeZone = TIMEZONE, now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
