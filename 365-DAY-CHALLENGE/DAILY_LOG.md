# Project 365 — Daily Log

Official record of the 365-day challenge: **23 Dec 2026 → 22 Dec 2027**,
Asia/Kathmandu. One entry per day. Missed days are recorded honestly —
never backfilled, never backdated.

Entry format (validated by `npm run check`):

```markdown
## Day N — YYYY-MM-DD
- **Project:** ...
- **Work completed:** ...
- **Technologies:** ...
- **Problems encountered:** ...
- **Solutions implemented:** ...
- **Commit:** <repo> <hash>
- **Next objective:** ...
```

---

## Day 1 — 2026-12-23
- **Project:** Project 365 tracker (this repository)
- **Work completed:** Activated Project 365. Inspected the GitHub account and inventoried 25 public + 1 private repositories with their known open gaps. Created this tracking repository with the 12-month roadmap (adapted to existing skills and projects), Week 1 plan, and project inventory. Built the progress engine and CLI (`src/progress.mjs`, `src/cli.mjs`) that parses this log, validates it against the challenge rules, and reports completion, streaks and missed days. Added a test suite and GitHub Actions CI. Then, at Prakash's direction, completed a full source-code audit of all 25 public repositories (AUDIT.md: functionality, stack, completion status, bugs, gaps, P0–P3 priorities) and upgraded the challenge to Advanced Engineering Mode with a detailed 52-week/365-day roadmap (ROADMAP_365.md), measurable milestones, weekly challenges, monthly deliverables, and an engineering standard (ENGINEERING_STANDARD.md).
- **Technologies:** JavaScript (Node.js, ES modules), node:test, Git, GitHub Actions, Markdown
- **Problems encountered:** The generic Month 1 plan (beginner HTML/CSS) does not match reality — flagships like TOURISM ONE and Sajilo Sawari already exist, with real open gaps. Also, a daily log entry cannot contain the hash of the commit that creates it.
- **Solutions implemented:** Rewrote Month 1 as "foundations, hardened": close known gaps in existing projects while building testing/Git/Python discipline. Log entry references the Day 1 feature commit and is itself committed right after it.
- **Commit:** project-365 0019584
- **Next objective:** Day 2 — Drawing-to-Model Lab: publish the fixed aspect-ratio bug, verify the live builder, enable real CI.

## Day 2 — 2026-12-24
- **Project:** Drawing-to-Model Lab (drawing-to-model-lab)
- **Work completed:** Published the plan-trace aspect-ratio fix that had been sitting uncommitted since 18 Dec. Traced points are normalised 0..1 over the plan image, but both axes were converted by the same factor, so on a non-square export (e.g. 1600×900) the house depth was stretched — a square trace became a square house. Added `traceToPixels(points, aspect)` in builder-core.js scaling y by image aspect (height/width) and wired builder.js to pass the real image dimensions. Also fixed window rows: three rows previously poked through the slab above; rows now share the 25%–85% band of floor height. Added two regression tests (landscape trace 70%×70% at 12 m known width → 6.75 m depth; three window rows stay below the slab). Added real CI: GitHub Actions running `npm run check` + `npm test` on push and pull requests. Verified the live builder auto-deployed the fix (traceToPixels present in served builder-core.js, builder.html HTTP 200); interactive in-browser tracing marked NOT TESTED.
- **Technologies:** JavaScript (ES modules), node:test, GitHub Actions, Vercel
- **Problems encountered:** Push was rejected — remote main (0698a4e) contained the same tree as the local base commit (cdbc2f5) under a different hash, so histories had diverged despite identical content. Also the fix had been live-broken for six days because it existed only as uncommitted changes in one clone.
- **Solutions implemented:** Verified the two trees were byte-identical (`git diff` empty), rebased the fix commit onto origin/main (duplicate base skipped automatically), re-ran tests, pushed cleanly. CI now guards every future push so a fix cannot silently sit unpublished again.
- **Commit:** drawing-to-model-lab 950dc46
- **Next objective:** Day 3 — Sajilo Sawari repo-truth sprint: locate Sprint 2/3 code or correct the README claims; system architecture doc.
