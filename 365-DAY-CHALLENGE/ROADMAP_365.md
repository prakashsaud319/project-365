# Project 365 — Advanced Engineering Roadmap (365 days)

Period: **23 Dec 2026 → 22 Dec 2027** · Asia/Kathmandu · Mode: **Advanced Engineering** (no beginner tutorials, no repetitive introductory exercises).

Built from the Day 1 source-code audit ([AUDIT.md](AUDIT.md)). Existing meaningful projects are improved before new repositories are created. Complexity is added only where the problem needs it — no forced microservices.

## How every week works

- **One challenging engineering objective** (the week's theme below)
- **One implementation milestone** and **one testing milestone** (stated per week)
- **One technical learning objective**, verified by a teach-back summary in the daily report — Prakash understands the architecture and decisions, not just receives code
- **One code review** (Day 7 of each week) and **GitHub contribution verification** every day

## How every month ends

Functioning technical milestone · architecture review · performance and testing results · technical report · GitHub progress review · next-month engineering plan. Months are 4-week blocks (Weeks 1–4, 5–8, …); gate weeks are marked.

## Engineering discipline (every major project)

Problem statement → PRD → system architecture → database architecture → API specification → roadmap → implementation → automated testing → security review → performance review → deployment → technical documentation. See [ENGINEERING_STANDARD.md](ENGINEERING_STANDARD.md).

## Measurable milestones (not commit counts)

| By | Milestone | Measured by |
|---|---|---|

| Day 7 | Audit baseline + first P0 fix live | Audit published; Drawing-to-Model fix live; CI running |
| Day 30 | Testing system established | ≥5 repos with CI; calculators' verified cases automated; coverage reported |
| Day 60 | Frontend architecture | One React rebuild shipped; perf budget + a11y checks on flagships |
| Day 90 | Backend + database | Sajilo API + Postgres schema live in staging; auth/RBAC tested |
| Day 120 | Full-stack product | End-to-end booking flow tested; security review documented |
| Day 150 | Python/data engineering | Typed Python pipeline in production use; verified-data ETL running |
| Day 180 | AI engineering | Grounded assistant + RAG with eval scores published; agent tooling with approval gates |
| Day 210 | Geospatial intelligence | PostGIS spatial APIs benchmarked; City Twin data pipeline reproducible |
| Day 240 | Domain platform | Architecture/civil suite integrated with verified math library |
| Day 270 | Production engineering | CI/CD + monitoring + rollback drill on flagships; OWASP review closed |
| Day 300 | Real users | Pilot/feedback loop running; verified records replacing SAMPLE measurably |
| Day 330 | Advanced integrated system | Multi-module feature shipped with tests/security/perf report |
| Day 365 | Production portfolio | Several production-quality projects, case studies, final technical report |

## The 52 weeks


### Week 1 — Audit & truth sprint

**Project focus:** All repos / Drawing-to-Model  
**Implementation + testing milestone:** Publish fixed builder bug + CI; repo claims match code; audit baseline metrics recorded

| Day | Date | Actionable task |
|---|---|---|
| 1 | 2026-12-23 | Full source-code audit of 25 public repos; create tracker, progress CLI, advanced roadmap (done Day 1) |
| 2 | 2026-12-24 | Drawing-to-Model Lab: publish aspect-ratio fix, verify live builder, enable real CI |
| 3 | 2026-12-25 | Sajilo Sawari repo-truth sprint: establish where Sprint 2/3 code lives; align README/repo; architecture doc |
| 4 | 2026-12-26 | SajiloSite: contract-test live Open-Meteo/Overpass/Nominatim APIs; fix or label failures |
| 5 | 2026-12-27 | Ghar Design Studio: README live link + extract plan/cost math into tested module |
| 6 | 2026-12-28 | TOURISM ONE: live sign-up→report→approve verification plan + first verified-data batch design |
| 7 | 2026-12-29 | Weekly review #1: code review, contribution verification, metrics baseline, Week 2 plan |

### Week 2 — Testing systems I

**Project focus:** Calculators + Site Balance  
**Implementation + testing milestone:** Convert hand-verified cases to automated tests; CI on 5 repos; coverage baseline

| Day | Date | Actionable task |
|---|---|---|
| 8 | 2026-12-30 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 9 | 2026-12-31 | Implement core module 1 with typed interfaces and error handling |
| 10 | 2027-01-01 | Implement core module 2 / integration; keep commits small and descriptive |
| 11 | 2027-01-02 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 12 | 2027-01-03 | Security + performance review of the week's change; fix highest-risk finding |
| 13 | 2027-01-04 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 14 | 2027-01-05 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 3 — Advanced JS architecture

**Project focus:** Ghar + SajiloSite  
**Implementation + testing milestone:** Extract pure logic modules from single-file apps; state/event architecture documented

| Day | Date | Actionable task |
|---|---|---|
| 15 | 2027-01-06 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 16 | 2027-01-07 | Implement core module 1 with typed interfaces and error handling |
| 17 | 2027-01-08 | Implement core module 2 / integration; keep commits small and descriptive |
| 18 | 2027-01-09 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 19 | 2027-01-10 | Security + performance review of the week's change; fix highest-risk finding |
| 20 | 2027-01-11 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 21 | 2027-01-12 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 4 — TypeScript migration path

**Project focus:** Site Balance / Lok Sewa  
**Implementation + testing milestone:** Strict TS core with typed domain models; no any in core; build pipeline

| Day | Date | Actionable task |
|---|---|---|
| 22 | 2027-01-13 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 23 | 2027-01-14 | Implement core module 1 with typed interfaces and error handling |
| 24 | 2027-01-15 | Implement core module 2 / integration; keep commits small and descriptive |
| 25 | 2027-01-16 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 26 | 2027-01-17 | Security + performance review of the week's change; fix highest-risk finding |
| 27 | 2027-01-18 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 28 | 2027-01-19 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 5 — React architecture

**Project focus:** Lok Sewa Prep rebuild  
**Implementation + testing milestone:** Component architecture, hooks, routing; quiz engine with tested state machine

| Day | Date | Actionable task |
|---|---|---|
| 29 | 2027-01-20 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 30 | 2027-01-21 | Implement core module 1 with typed interfaces and error handling |
| 31 | 2027-01-22 | Implement core module 2 / integration; keep commits small and descriptive |
| 32 | 2027-01-23 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 33 | 2027-01-24 | Security + performance review of the week's change; fix highest-risk finding |
| 34 | 2027-01-25 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 35 | 2027-01-26 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 6 — Frontend performance & a11y

**Project focus:** City Twin + Fallingwater  
**Implementation + testing milestone:** Performance budgets met on mid phone profile; a11y audit fixes; lazy data loading

| Day | Date | Actionable task |
|---|---|---|
| 36 | 2027-01-27 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 37 | 2027-01-28 | Implement core module 1 with typed interfaces and error handling |
| 38 | 2027-01-29 | Implement core module 2 / integration; keep commits small and descriptive |
| 39 | 2027-01-30 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 40 | 2027-01-31 | Security + performance review of the week's change; fix highest-risk finding |
| 41 | 2027-02-01 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 42 | 2027-02-02 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 7 — Design systems

**Project focus:** TOURISM ONE + portfolio tools  
**Implementation + testing milestone:** Shared tokens/components documented; visual regression checks

| Day | Date | Actionable task |
|---|---|---|
| 43 | 2027-02-03 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 44 | 2027-02-04 | Implement core module 1 with typed interfaces and error handling |
| 45 | 2027-02-05 | Implement core module 2 / integration; keep commits small and descriptive |
| 46 | 2027-02-06 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 47 | 2027-02-07 | Security + performance review of the week's change; fix highest-risk finding |
| 48 | 2027-02-08 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 49 | 2027-02-09 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 8 — Node API engineering

**Project focus:** Sajilo Sawari backend core  
**Implementation + testing milestone:** REST API spec (OpenAPI), validation, error model, integration tests

| Day | Date | Actionable task |
|---|---|---|
| 50 | 2027-02-10 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 51 | 2027-02-11 | Implement core module 1 with typed interfaces and error handling |
| 52 | 2027-02-12 | Implement core module 2 / integration; keep commits small and descriptive |
| 53 | 2027-02-13 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 54 | 2027-02-14 | Security + performance review of the week's change; fix highest-risk finding |
| 55 | 2027-02-15 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 56 | 2027-02-16 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 9 — Database engineering I

**Project focus:** Sajilo Sawari / Postgres  
**Implementation + testing milestone:** Schema, migrations, indexes, transactions; seed + rollback tested

| Day | Date | Actionable task |
|---|---|---|
| 57 | 2027-02-17 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 58 | 2027-02-18 | Implement core module 1 with typed interfaces and error handling |
| 59 | 2027-02-19 | Implement core module 2 / integration; keep commits small and descriptive |
| 60 | 2027-02-20 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 61 | 2027-02-21 | Security + performance review of the week's change; fix highest-risk finding |
| 62 | 2027-02-22 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 63 | 2027-02-23 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 10 — Auth & RBAC

**Project focus:** Sajilo + TOURISM ONE  
**Implementation + testing milestone:** Session/JWT design, role checks server-side, auth attack-surface review

| Day | Date | Actionable task |
|---|---|---|
| 64 | 2027-02-24 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 65 | 2027-02-25 | Implement core module 1 with typed interfaces and error handling |
| 66 | 2027-02-26 | Implement core module 2 / integration; keep commits small and descriptive |
| 67 | 2027-02-27 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 68 | 2027-02-28 | Security + performance review of the week's change; fix highest-risk finding |
| 69 | 2027-03-01 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 70 | 2027-03-02 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 11 — Real-time systems

**Project focus:** Sajilo dispatch  
**Implementation + testing milestone:** WebSocket/SSE trip events, reconnection, idempotency, load test

| Day | Date | Actionable task |
|---|---|---|
| 71 | 2027-03-03 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 72 | 2027-03-04 | Implement core module 1 with typed interfaces and error handling |
| 73 | 2027-03-05 | Implement core module 2 / integration; keep commits small and descriptive |
| 74 | 2027-03-06 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 75 | 2027-03-07 | Security + performance review of the week's change; fix highest-risk finding |
| 76 | 2027-03-08 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 77 | 2027-03-09 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 12 — Background processing

**Project focus:** TOURISM ONE  
**Implementation + testing milestone:** Job queue for verification/notifications; retries, dead-letter, observability

| Day | Date | Actionable task |
|---|---|---|
| 78 | 2027-03-10 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 79 | 2027-03-11 | Implement core module 1 with typed interfaces and error handling |
| 80 | 2027-03-12 | Implement core module 2 / integration; keep commits small and descriptive |
| 81 | 2027-03-13 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 82 | 2027-03-14 | Security + performance review of the week's change; fix highest-risk finding |
| 83 | 2027-03-15 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 84 | 2027-03-16 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 13 — API productization

**Project focus:** SajiloSite APIs  
**Implementation + testing milestone:** Contract tests for Open-Meteo/Overpass/Nominatim; caching, rate limits, fallbacks

| Day | Date | Actionable task |
|---|---|---|
| 85 | 2027-03-17 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 86 | 2027-03-18 | Implement core module 1 with typed interfaces and error handling |
| 87 | 2027-03-19 | Implement core module 2 / integration; keep commits small and descriptive |
| 88 | 2027-03-20 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 89 | 2027-03-21 | Security + performance review of the week's change; fix highest-risk finding |
| 90 | 2027-03-22 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 91 | 2027-03-23 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 14 — Full-stack hardening

**Project focus:** Itihas Uncovered  
**Implementation + testing milestone:** Portable scripts, real auth replacing demo passcode, deployment + CI

| Day | Date | Actionable task |
|---|---|---|
| 92 | 2027-03-24 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 93 | 2027-03-25 | Implement core module 1 with typed interfaces and error handling |
| 94 | 2027-03-26 | Implement core module 2 / integration; keep commits small and descriptive |
| 95 | 2027-03-27 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 96 | 2027-03-28 | Security + performance review of the week's change; fix highest-risk finding |
| 97 | 2027-03-29 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 98 | 2027-03-30 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 15 — Python engineering I

**Project focus:** Doteli dataset pipeline  
**Implementation + testing milestone:** Typed Python package, tests, CLI; dataset quality report

| Day | Date | Actionable task |
|---|---|---|
| 99 | 2027-03-31 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 100 | 2027-04-01 | Implement core module 1 with typed interfaces and error handling |
| 101 | 2027-04-02 | Implement core module 2 / integration; keep commits small and descriptive |
| 102 | 2027-04-03 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 103 | 2027-04-04 | Security + performance review of the week's change; fix highest-risk finding |
| 104 | 2027-04-05 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 105 | 2027-04-06 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 16 — Python data engineering

**Project focus:** TOURISM ONE data  
**Implementation + testing milestone:** ETL for verified destinations; provenance, dedup, validation gates

| Day | Date | Actionable task |
|---|---|---|
| 106 | 2027-04-07 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 107 | 2027-04-08 | Implement core module 1 with typed interfaces and error handling |
| 108 | 2027-04-09 | Implement core module 2 / integration; keep commits small and descriptive |
| 109 | 2027-04-10 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 110 | 2027-04-11 | Security + performance review of the week's change; fix highest-risk finding |
| 111 | 2027-04-12 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 112 | 2027-04-13 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 17 — Python APIs & automation

**Project focus:** SajiloSite / Mahakali data  
**Implementation + testing milestone:** FastAPI service or automation workers; scheduled jobs with monitoring

| Day | Date | Actionable task |
|---|---|---|
| 113 | 2027-04-14 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 114 | 2027-04-15 | Implement core module 1 with typed interfaces and error handling |
| 115 | 2027-04-16 | Implement core module 2 / integration; keep commits small and descriptive |
| 116 | 2027-04-17 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 117 | 2027-04-18 | Security + performance review of the week's change; fix highest-risk finding |
| 118 | 2027-04-19 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 119 | 2027-04-20 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 18 — Data quality systems

**Project focus:** All flagship data  
**Implementation + testing milestone:** Data contracts, freshness checks, dashboards; SAMPLE replacement plan executed

| Day | Date | Actionable task |
|---|---|---|
| 120 | 2027-04-21 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 121 | 2027-04-22 | Implement core module 1 with typed interfaces and error handling |
| 122 | 2027-04-23 | Implement core module 2 / integration; keep commits small and descriptive |
| 123 | 2027-04-24 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 124 | 2027-04-25 | Security + performance review of the week's change; fix highest-risk finding |
| 125 | 2027-04-26 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 126 | 2027-04-27 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 19 — LLM application engineering

**Project focus:** TOURISM ONE assistant  
**Implementation + testing milestone:** Grounded assistant with citations, structured outputs, provider fallback

| Day | Date | Actionable task |
|---|---|---|
| 127 | 2027-04-28 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 128 | 2027-04-29 | Implement core module 1 with typed interfaces and error handling |
| 129 | 2027-04-30 | Implement core module 2 / integration; keep commits small and descriptive |
| 130 | 2027-05-01 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 131 | 2027-05-02 | Security + performance review of the week's change; fix highest-risk finding |
| 132 | 2027-05-03 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 133 | 2027-05-04 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 20 — RAG & vector search

**Project focus:** Itihas AI guide  
**Implementation + testing milestone:** Embeddings + pgvector retrieval over verified records; eval set

| Day | Date | Actionable task |
|---|---|---|
| 134 | 2027-05-05 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 135 | 2027-05-06 | Implement core module 1 with typed interfaces and error handling |
| 136 | 2027-05-07 | Implement core module 2 / integration; keep commits small and descriptive |
| 137 | 2027-05-08 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 138 | 2027-05-09 | Security + performance review of the week's change; fix highest-risk finding |
| 139 | 2027-05-10 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 140 | 2027-05-11 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 21 — Tool-using agents

**Project focus:** Project 365 agent tools  
**Implementation + testing milestone:** Agent with tools, planning, human approval gates, audit log

| Day | Date | Actionable task |
|---|---|---|
| 141 | 2027-05-12 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 142 | 2027-05-13 | Implement core module 1 with typed interfaces and error handling |
| 143 | 2027-05-14 | Implement core module 2 / integration; keep commits small and descriptive |
| 144 | 2027-05-15 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 145 | 2027-05-16 | Security + performance review of the week's change; fix highest-risk finding |
| 146 | 2027-05-17 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 147 | 2027-05-18 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 22 — Multi-agent orchestration

**Project focus:** Research/build/review agents  
**Implementation + testing milestone:** Orchestrated workflow with failure recovery; measured task success rate

| Day | Date | Actionable task |
|---|---|---|
| 148 | 2027-05-19 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 149 | 2027-05-20 | Implement core module 1 with typed interfaces and error handling |
| 150 | 2027-05-21 | Implement core module 2 / integration; keep commits small and descriptive |
| 151 | 2027-05-22 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 152 | 2027-05-23 | Security + performance review of the week's change; fix highest-risk finding |
| 153 | 2027-05-24 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 154 | 2027-05-25 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 23 — Agent evaluation & observability

**Project focus:** AI systems  
**Implementation + testing milestone:** Eval harness, tracing, cost/latency budgets, regression suite

| Day | Date | Actionable task |
|---|---|---|
| 155 | 2027-05-26 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 156 | 2027-05-27 | Implement core module 1 with typed interfaces and error handling |
| 157 | 2027-05-28 | Implement core module 2 / integration; keep commits small and descriptive |
| 158 | 2027-05-29 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 159 | 2027-05-30 | Security + performance review of the week's change; fix highest-risk finding |
| 160 | 2027-05-31 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 161 | 2027-06-01 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 24 — Month 6 gate: AI product

**Project focus:** TOURISM ONE / Itihas  
**Implementation + testing milestone:** AI milestone demo + evaluation report; no ungrounded claims

| Day | Date | Actionable task |
|---|---|---|
| 162 | 2027-06-02 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 163 | 2027-06-03 | Implement core module 1 with typed interfaces and error handling |
| 164 | 2027-06-04 | Implement core module 2 / integration; keep commits small and descriptive |
| 165 | 2027-06-05 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 166 | 2027-06-06 | Security + performance review of the week's change; fix highest-risk finding |
| 167 | 2027-06-07 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 168 | 2027-06-08 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 25 — Geospatial engineering I

**Project focus:** City Twin data pipeline  
**Implementation + testing milestone:** OSM extract pipeline, tiling/LOD, reproducible data build

| Day | Date | Actionable task |
|---|---|---|
| 169 | 2027-06-09 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 170 | 2027-06-10 | Implement core module 1 with typed interfaces and error handling |
| 171 | 2027-06-11 | Implement core module 2 / integration; keep commits small and descriptive |
| 172 | 2027-06-12 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 173 | 2027-06-13 | Security + performance review of the week's change; fix highest-risk finding |
| 174 | 2027-06-14 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 175 | 2027-06-15 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 26 — PostGIS & spatial APIs

**Project focus:** TOURISM ONE Smart Map  
**Implementation + testing milestone:** Spatial indexes, nearest/within queries benchmarked

| Day | Date | Actionable task |
|---|---|---|
| 176 | 2027-06-16 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 177 | 2027-06-17 | Implement core module 1 with typed interfaces and error handling |
| 178 | 2027-06-18 | Implement core module 2 / integration; keep commits small and descriptive |
| 179 | 2027-06-19 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 180 | 2027-06-20 | Security + performance review of the week's change; fix highest-risk finding |
| 181 | 2027-06-21 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 182 | 2027-06-22 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 27 — Geospatial intelligence

**Project focus:** SajiloSite  
**Implementation + testing milestone:** Site scoring engine with explainable factors + tests

| Day | Date | Actionable task |
|---|---|---|
| 183 | 2027-06-23 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 184 | 2027-06-24 | Implement core module 1 with typed interfaces and error handling |
| 185 | 2027-06-25 | Implement core module 2 / integration; keep commits small and descriptive |
| 186 | 2027-06-26 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 187 | 2027-06-27 | Security + performance review of the week's change; fix highest-risk finding |
| 188 | 2027-06-28 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 189 | 2027-06-29 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 28 — Real-time location

**Project focus:** Sajilo Sawari tracking  
**Implementation + testing milestone:** Driver location stream, privacy model, battery-aware updates

| Day | Date | Actionable task |
|---|---|---|
| 190 | 2027-06-30 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 191 | 2027-07-01 | Implement core module 1 with typed interfaces and error handling |
| 192 | 2027-07-02 | Implement core module 2 / integration; keep commits small and descriptive |
| 193 | 2027-07-03 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 194 | 2027-07-04 | Security + performance review of the week's change; fix highest-risk finding |
| 195 | 2027-07-05 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 196 | 2027-07-06 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 29 — Architecture tech I

**Project focus:** Ghar Design Studio  
**Implementation + testing milestone:** Constraint-based plan generation improvements; geometry test suite

| Day | Date | Actionable task |
|---|---|---|
| 197 | 2027-07-07 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 198 | 2027-07-08 | Implement core module 1 with typed interfaces and error handling |
| 199 | 2027-07-09 | Implement core module 2 / integration; keep commits small and descriptive |
| 200 | 2027-07-10 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 201 | 2027-07-11 | Security + performance review of the week's change; fix highest-risk finding |
| 202 | 2027-07-12 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 203 | 2027-07-13 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 30 — Architecture tech II

**Project focus:** BOQ / construction suite  
**Implementation + testing milestone:** Unified estimation engine, rate database, export pipeline

| Day | Date | Actionable task |
|---|---|---|
| 204 | 2027-07-14 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 205 | 2027-07-15 | Implement core module 1 with typed interfaces and error handling |
| 206 | 2027-07-16 | Implement core module 2 / integration; keep commits small and descriptive |
| 207 | 2027-07-17 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 208 | 2027-07-18 | Security + performance review of the week's change; fix highest-risk finding |
| 209 | 2027-07-19 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 210 | 2027-07-20 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 31 — Civil engineering systems

**Project focus:** Surveying/Earthwork/Manning  
**Implementation + testing milestone:** Shared engineering-math library with verified test vectors

| Day | Date | Actionable task |
|---|---|---|
| 211 | 2027-07-21 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 212 | 2027-07-22 | Implement core module 1 with typed interfaces and error handling |
| 213 | 2027-07-23 | Implement core module 2 / integration; keep commits small and descriptive |
| 214 | 2027-07-24 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 215 | 2027-07-25 | Security + performance review of the week's change; fix highest-risk finding |
| 216 | 2027-07-26 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 217 | 2027-07-27 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 32 — Month 8 gate: domain platform

**Project focus:** Architecture suite  
**Implementation + testing milestone:** Integrated demo + technical report

| Day | Date | Actionable task |
|---|---|---|
| 218 | 2027-07-28 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 219 | 2027-07-29 | Implement core module 1 with typed interfaces and error handling |
| 220 | 2027-07-30 | Implement core module 2 / integration; keep commits small and descriptive |
| 221 | 2027-07-31 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 222 | 2027-08-01 | Security + performance review of the week's change; fix highest-risk finding |
| 223 | 2027-08-02 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 224 | 2027-08-03 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 33 — Advanced React & state

**Project focus:** TOURISM ONE  
**Implementation + testing milestone:** Server components/data patterns, optimistic UI, error boundaries

| Day | Date | Actionable task |
|---|---|---|
| 225 | 2027-08-04 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 226 | 2027-08-05 | Implement core module 1 with typed interfaces and error handling |
| 227 | 2027-08-06 | Implement core module 2 / integration; keep commits small and descriptive |
| 228 | 2027-08-07 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 229 | 2027-08-08 | Security + performance review of the week's change; fix highest-risk finding |
| 230 | 2027-08-09 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 231 | 2027-08-10 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 34 — Backend architecture

**Project focus:** Flagship APIs  
**Implementation + testing milestone:** Caching, pagination, versioning, backwards-compat policy

| Day | Date | Actionable task |
|---|---|---|
| 232 | 2027-08-11 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 233 | 2027-08-12 | Implement core module 1 with typed interfaces and error handling |
| 234 | 2027-08-13 | Implement core module 2 / integration; keep commits small and descriptive |
| 235 | 2027-08-14 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 236 | 2027-08-15 | Security + performance review of the week's change; fix highest-risk finding |
| 237 | 2027-08-16 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 238 | 2027-08-17 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 35 — Database optimization

**Project focus:** Postgres deep dive  
**Implementation + testing milestone:** Query plans, index tuning, connection pooling, backup/restore drill

| Day | Date | Actionable task |
|---|---|---|
| 239 | 2027-08-18 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 240 | 2027-08-19 | Implement core module 1 with typed interfaces and error handling |
| 241 | 2027-08-20 | Implement core module 2 / integration; keep commits small and descriptive |
| 242 | 2027-08-21 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 243 | 2027-08-22 | Security + performance review of the week's change; fix highest-risk finding |
| 244 | 2027-08-23 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 245 | 2027-08-24 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 36 — Cybersecurity I

**Project focus:** All flagships  
**Implementation + testing milestone:** OWASP review, dependency audit, secrets scanning, security headers

| Day | Date | Actionable task |
|---|---|---|
| 246 | 2027-08-25 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 247 | 2027-08-26 | Implement core module 1 with typed interfaces and error handling |
| 248 | 2027-08-27 | Implement core module 2 / integration; keep commits small and descriptive |
| 249 | 2027-08-28 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 250 | 2027-08-29 | Security + performance review of the week's change; fix highest-risk finding |
| 251 | 2027-08-30 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 252 | 2027-08-31 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 37 — Cybersecurity II

**Project focus:** Auth/data systems  
**Implementation + testing milestone:** Threat models, rate limiting, audit logs, incident playbook

| Day | Date | Actionable task |
|---|---|---|
| 253 | 2027-09-01 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 254 | 2027-09-02 | Implement core module 1 with typed interfaces and error handling |
| 255 | 2027-09-03 | Implement core module 2 / integration; keep commits small and descriptive |
| 256 | 2027-09-04 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 257 | 2027-09-05 | Security + performance review of the week's change; fix highest-risk finding |
| 258 | 2027-09-06 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 259 | 2027-09-07 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 38 — DevOps & CI/CD

**Project focus:** All active repos  
**Implementation + testing milestone:** CI everywhere it matters, preview deploys, release process

| Day | Date | Actionable task |
|---|---|---|
| 260 | 2027-09-08 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 261 | 2027-09-09 | Implement core module 1 with typed interfaces and error handling |
| 262 | 2027-09-10 | Implement core module 2 / integration; keep commits small and descriptive |
| 263 | 2027-09-11 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 264 | 2027-09-12 | Security + performance review of the week's change; fix highest-risk finding |
| 265 | 2027-09-13 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 266 | 2027-09-14 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 39 — Cloud infrastructure

**Project focus:** Flagship deployment  
**Implementation + testing milestone:** Environments, IaC/config as code, cost guardrails (no paid spend without approval)

| Day | Date | Actionable task |
|---|---|---|
| 267 | 2027-09-15 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 268 | 2027-09-16 | Implement core module 1 with typed interfaces and error handling |
| 269 | 2027-09-17 | Implement core module 2 / integration; keep commits small and descriptive |
| 270 | 2027-09-18 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 271 | 2027-09-19 | Security + performance review of the week's change; fix highest-risk finding |
| 272 | 2027-09-20 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 273 | 2027-09-21 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 40 — Production reliability

**Project focus:** Live products  
**Implementation + testing milestone:** Health checks, uptime/error monitoring, SLOs, rollback drill

| Day | Date | Actionable task |
|---|---|---|
| 274 | 2027-09-22 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 275 | 2027-09-23 | Implement core module 1 with typed interfaces and error handling |
| 276 | 2027-09-24 | Implement core module 2 / integration; keep commits small and descriptive |
| 277 | 2027-09-25 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 278 | 2027-09-26 | Security + performance review of the week's change; fix highest-risk finding |
| 279 | 2027-09-27 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 280 | 2027-09-28 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 41 — Real users I

**Project focus:** Sajilo pilot readiness  
**Implementation + testing milestone:** Pilot plan, feedback instrumentation, privacy/consent

| Day | Date | Actionable task |
|---|---|---|
| 281 | 2027-09-29 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 282 | 2027-09-30 | Implement core module 1 with typed interfaces and error handling |
| 283 | 2027-10-01 | Implement core module 2 / integration; keep commits small and descriptive |
| 284 | 2027-10-02 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 285 | 2027-10-03 | Security + performance review of the week's change; fix highest-risk finding |
| 286 | 2027-10-04 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 287 | 2027-10-05 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 42 — Real users II

**Project focus:** TOURISM ONE verified data  
**Implementation + testing milestone:** Field-verification workflow with real records; data quality metrics

| Day | Date | Actionable task |
|---|---|---|
| 288 | 2027-10-06 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 289 | 2027-10-07 | Implement core module 1 with typed interfaces and error handling |
| 290 | 2027-10-08 | Implement core module 2 / integration; keep commits small and descriptive |
| 291 | 2027-10-09 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 292 | 2027-10-10 | Security + performance review of the week's change; fix highest-risk finding |
| 293 | 2027-10-11 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 294 | 2027-10-12 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 43 — Accessibility & i18n

**Project focus:** EN/NE products  
**Implementation + testing milestone:** WCAG pass, Nepali localization review, low-bandwidth mode

| Day | Date | Actionable task |
|---|---|---|
| 295 | 2027-10-13 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 296 | 2027-10-14 | Implement core module 1 with typed interfaces and error handling |
| 297 | 2027-10-15 | Implement core module 2 / integration; keep commits small and descriptive |
| 298 | 2027-10-16 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 299 | 2027-10-17 | Security + performance review of the week's change; fix highest-risk finding |
| 300 | 2027-10-18 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 301 | 2027-10-19 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 44 — Offline-first engineering

**Project focus:** Suraksha / MeshLink demo  
**Implementation + testing milestone:** PWA offline, sync conflicts, storage limits tested

| Day | Date | Actionable task |
|---|---|---|
| 302 | 2027-10-20 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 303 | 2027-10-21 | Implement core module 1 with typed interfaces and error handling |
| 304 | 2027-10-22 | Implement core module 2 / integration; keep commits small and descriptive |
| 305 | 2027-10-23 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 306 | 2027-10-24 | Security + performance review of the week's change; fix highest-risk finding |
| 307 | 2027-10-25 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 308 | 2027-10-26 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 45 — Advanced integrated build I

**Project focus:** Chosen flagship  
**Implementation + testing milestone:** Multi-module feature: API+DB+AI+real-time where appropriate

| Day | Date | Actionable task |
|---|---|---|
| 309 | 2027-10-27 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 310 | 2027-10-28 | Implement core module 1 with typed interfaces and error handling |
| 311 | 2027-10-29 | Implement core module 2 / integration; keep commits small and descriptive |
| 312 | 2027-10-30 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 313 | 2027-10-31 | Security + performance review of the week's change; fix highest-risk finding |
| 314 | 2027-11-01 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 315 | 2027-11-02 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 46 — Advanced integrated build II

**Project focus:** Chosen flagship  
**Implementation + testing milestone:** Hardening: tests, security, performance, docs, deployment

| Day | Date | Actionable task |
|---|---|---|
| 316 | 2027-11-03 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 317 | 2027-11-04 | Implement core module 1 with typed interfaces and error handling |
| 318 | 2027-11-05 | Implement core module 2 / integration; keep commits small and descriptive |
| 319 | 2027-11-06 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 320 | 2027-11-07 | Security + performance review of the week's change; fix highest-risk finding |
| 321 | 2027-11-08 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 322 | 2027-11-09 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 47 — Android engineering

**Project focus:** MeshLink native  
**Implementation + testing milestone:** JDK/SDK build, APK, unit/instrumented tests running

| Day | Date | Actionable task |
|---|---|---|
| 323 | 2027-11-10 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 324 | 2027-11-11 | Implement core module 1 with typed interfaces and error handling |
| 325 | 2027-11-12 | Implement core module 2 / integration; keep commits small and descriptive |
| 326 | 2027-11-13 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 327 | 2027-11-14 | Security + performance review of the week's change; fix highest-risk finding |
| 328 | 2027-11-15 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 329 | 2027-11-16 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 48 — Distributed/offline systems

**Project focus:** MeshLink protocol  
**Implementation + testing milestone:** Two-phone verification prep, protocol hardening, simulator parity

| Day | Date | Actionable task |
|---|---|---|
| 330 | 2027-11-17 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 331 | 2027-11-18 | Implement core module 1 with typed interfaces and error handling |
| 332 | 2027-11-19 | Implement core module 2 / integration; keep commits small and descriptive |
| 333 | 2027-11-20 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 334 | 2027-11-21 | Security + performance review of the week's change; fix highest-risk finding |
| 335 | 2027-11-22 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 336 | 2027-11-23 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 49 — Open-source product polish

**Project focus:** Top 6 repos  
**Implementation + testing milestone:** Licenses (his choice), topics, docs, demos, contribution guides

| Day | Date | Actionable task |
|---|---|---|
| 337 | 2027-11-24 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 338 | 2027-11-25 | Implement core module 1 with typed interfaces and error handling |
| 339 | 2027-11-26 | Implement core module 2 / integration; keep commits small and descriptive |
| 340 | 2027-11-27 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 341 | 2027-11-28 | Security + performance review of the week's change; fix highest-risk finding |
| 342 | 2027-11-29 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 343 | 2027-11-30 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 50 — Developer portfolio platform

**Project focus:** saudprakash.com.np  
**Implementation + testing milestone:** Case studies with architecture decisions and measured results

| Day | Date | Actionable task |
|---|---|---|
| 344 | 2027-12-01 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 345 | 2027-12-02 | Implement core module 1 with typed interfaces and error handling |
| 346 | 2027-12-03 | Implement core module 2 / integration; keep commits small and descriptive |
| 347 | 2027-12-04 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 348 | 2027-12-05 | Security + performance review of the week's change; fix highest-risk finding |
| 349 | 2027-12-06 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 350 | 2027-12-07 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 51 — Final hardening

**Project focus:** P0 projects  
**Implementation + testing milestone:** Close remaining P0 gaps; final code reviews

| Day | Date | Actionable task |
|---|---|---|
| 351 | 2027-12-08 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 352 | 2027-12-09 | Implement core module 1 with typed interfaces and error handling |
| 353 | 2027-12-10 | Implement core module 2 / integration; keep commits small and descriptive |
| 354 | 2027-12-11 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 355 | 2027-12-12 | Security + performance review of the week's change; fix highest-risk finding |
| 356 | 2027-12-13 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 357 | 2027-12-14 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

### Week 52 — Year gate: production portfolio

**Project focus:** All  
**Implementation + testing milestone:** Final report, demos, reflection, next-year architecture plan

| Day | Date | Actionable task |
|---|---|---|
| 358 | 2027-12-15 | Design: problem/PRD + architecture decision record for this week's objective; define measurable acceptance criteria |
| 359 | 2027-12-16 | Implement core module 1 with typed interfaces and error handling |
| 360 | 2027-12-17 | Implement core module 2 / integration; keep commits small and descriptive |
| 361 | 2027-12-18 | Testing milestone: unit + integration/contract tests for this week's work; fix failures |
| 362 | 2027-12-19 | Security + performance review of the week's change; fix highest-risk finding |
| 363 | 2027-12-20 | Deploy/verify live (or staging) and document: API/architecture notes + learning teach-back summary |
| 364 | 2027-12-21 | Weekly challenge review: code review, contribution verification, metrics update, next week plan |

Day 365 is the final gate: production portfolio review, technical report, and next-year plan. (52 weeks = 364 days; Day 365 closes the year.)


| 365 | 2027-12-22 | **Final gate:** production portfolio review, year technical report, demos, reflection, next-year architecture plan |
