# Project 365 — One Year of Daily Software Engineering

**Build something real every day for 365 days.**

| | |
|---|---|
| Developer | Prakash Saud ([@prakashsaud319](https://github.com/prakashsaud319)) |
| Period | **23 Dec 2026 → 22 Dec 2027** (365 consecutive calendar days) |
| Timezone | Asia/Kathmandu (Nepal) |
| Daily target | 1–3 hours of genuine development (shorter when necessary, never empty) |
| Record | This repository + the project repositories linked from the daily log |

## The rules

1. Code or do meaningful software engineering work **every calendar day**.
2. Every contribution represents **genuine work** — no empty commits, no
   artificial activity, no backdating.
3. Test every important feature before calling it done.
4. Push verified work to GitHub the same day and verify the contribution.
5. Log every day in [`365-DAY-CHALLENGE/DAILY_LOG.md`](365-DAY-CHALLENGE/DAILY_LOG.md).
6. A missed day is reported honestly. The streak is never faked.
7. Finish projects before starting new ones. Quality over repository count.

## Progress

Check the current state any time:

```bash
node src/cli.mjs            # human-readable report
node src/cli.mjs --json     # machine-readable
node src/cli.mjs --check    # validate the daily log (used by CI)
npm test                    # run the test suite
```

The progress engine ([`src/progress.mjs`](src/progress.mjs)) parses the daily
log, validates it against the challenge rules (sequential days, correct
calendar dates, required fields, no duplicates, no future entries) and
computes completion, streaks and missed days.

## Documents

- [Daily log](365-DAY-CHALLENGE/DAILY_LOG.md) — one entry per day, the official record
- [Audit](365-DAY-CHALLENGE/AUDIT.md) — Day 1 source-code audit of all 25 public repositories
- [Roadmap](365-DAY-CHALLENGE/ROADMAP.md) — advanced engineering arc of the year
- [365-day roadmap](365-DAY-CHALLENGE/ROADMAP_365.md) — 52 weekly objectives, daily tasks, measurable milestones
- [Engineering standard](365-DAY-CHALLENGE/ENGINEERING_STANDARD.md) — PRD → architecture → testing → security → deployment
- [Week 1 plan](365-DAY-CHALLENGE/WEEK_01.md) — days 1–7
- [Project inventory](365-DAY-CHALLENGE/PROJECTS.md) — existing projects and their status at Day 1

## Daily session structure

1. Review yesterday's progress.
2. Identify today's objective.
3. Select a small, meaningful coding task.
4. Implement it.
5. Test it.
6. Fix what the tests find.
7. Update documentation when needed.
8. Commit with a descriptive message (`feat:`, `fix:`, `docs:`, `test:`, …).
9. Push and verify the GitHub contribution.
10. Update the daily log and report.

Weekly review every 7 days, monthly review at each month's end.

## End goal

By 22 Dec 2027: a complete genuine contribution history, a collection of
finished and documented projects, deployed applications where practical, and a
professional developer portfolio.
