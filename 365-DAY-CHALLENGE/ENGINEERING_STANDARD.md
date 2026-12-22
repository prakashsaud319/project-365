# Engineering Standard — Project 365 Advanced Mode

Every major project produces, at a scale appropriate to the problem
(no forced microservices, no unnecessary complexity):

1. **Problem statement** — who hurts, how, and how we will know it is solved.
2. **Product requirements (PRD)** — users, scope, non-goals, acceptance criteria.
3. **System architecture** — components, boundaries, data flow, ADRs for
   decisions that are expensive to reverse.
4. **Database architecture** — schema, relationships, indexes, migrations,
   backup/restore, data provenance and verification states.
5. **API specification** — contract first (OpenAPI or typed interfaces),
   validation, error model, versioning, rate limits.
6. **Development roadmap** — milestones that are measurable, not commit counts.
7. **Implementation** — clean, maintainable, documented code; small commits.
8. **Automated testing** — unit, integration/contract, and end-to-end where
   the risk justifies it; tests run in CI.
9. **Security review** — threat model, auth/RBAC server-side, secrets never
   committed, dependency audit, OWASP checks.
10. **Performance review** — budgets, measured before/after, phone/low-bandwidth
    reality for Nepal users.
11. **Deployment** — reproducible, with rollback; live verification after deploy.
12. **Technical documentation** — README that matches reality, live link,
    architecture notes, honest limitations, NOT TESTED labelled as such.

## Daily engineering activity

Implement an advanced feature · refactor an architectural component · improve
performance · build testing systems · investigate a technical problem ·
integrate an API · prototype a technology with evaluation · improve security ·
fix a real bug · write technical documentation. Never artificial commits.

## Learning balance

Building is paired with understanding: every daily report explains the
architecture/decision in plain language and ends with a teach-back point.
Weekly code review checks that Prakash can explain and modify the system —
the goal is an independent engineer, not AI-generated output he cannot own.
Advanced topics are introduced through real project needs, in this order of
emphasis: system architecture, full-stack, databases, advanced JS/TS, Python,
AI/LLM + agents, geospatial, real-time, DevOps/CI-CD, cybersecurity,
performance, reliability.

## AI agent engineering rules

Tool-using agents with planning/execution, multi-agent collaboration where it
earns its complexity, RAG/vector search over verified records, agent memory,
structured outputs, human-in-the-loop approval for consequential actions,
evaluation harnesses with measured success rates, observability (traces,
cost, latency), and failure recovery. Agent performance is measured, never
merely claimed. AI assists; humans verify facts.

## Safety boundaries

No destructive changes, credential exposure, or irreversible GitHub
operations without Prakash's explicit approval. No paid infrastructure
without approval. Missed days reported honestly; contributions verified
daily and failures reported immediately.
