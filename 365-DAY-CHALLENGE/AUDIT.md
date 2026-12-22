# GitHub Audit — Day 1 (23 Dec 2026)

Complete audit of Prakash Saud's 25 public repositories that existed before
Project 365 (the 26th, `project-365`, is the tracker itself). The private
portfolio repo was not audited here.

## Method and honesty limits

Every repository was cloned and inspected: file structure, lines of code,
README claims vs. actual contents, technology stack, test files, CI
workflows, licenses, topics, open issues/PRs, and code patterns
(`innerHTML`, `fetch`, `localStorage`, ARIA usage). All 19 homepage/live URLs
were fetched. Test suites that exist and run without installing dependencies
were executed. Known open gaps from prior verified work were cross-checked.

This is a **static + live-availability audit**, not a full manual QA pass of
every user flow in every app. Where a flow was not exercised, the status says
so. Deep per-project QA is scheduled in the roadmap before any project is
called complete. A repository existing never counts as a project being done.

## Headline findings

- **19 of 25 repos have a live site, and all 19 returned HTTP 200** on audit day.
- **Only 6 of 25 repos have any tests; only 2 have CI** (tourism-one, meshlink).
  Executed during audit: drawing-to-model-lab 25/25, local-markdown-links 4/4,
  site-balance 5/5, meshlink simulator 25/25. TOURISM ONE CI green on GitHub.
- **15 repos are single-file `index.html` apps** (README + one HTML file).
  They work, but logic cannot be unit-tested, reused, or reviewed in pieces.
- **No repository has a license.** Only 3 have GitHub topics. Almost no README
  links to its own live app (only the City Twin does) — visitors landing on
  GitHub cannot try the product. This is the cheapest high-value fix in the
  whole account.
- **Claims sometimes outrun the repo.** Sajilo Sawari's README says Sprint 2/3
  (backend, database, payments) shipped, but the repo contains only a
  Sprint 1 prototype `index.html` — the production core is not in this repo.
  Either the code lives elsewhere or the claim is ahead of the code; Day 3–4
  work must establish the truth and make repo and README match.
- **One repo is empty** (Smart-Heritage, 0 files) and duplicates the concept
  of itihas-uncovered. Decision needed (archive/merge) — destructive or
  irreversible GitHub actions need Prakash's approval, so nothing was changed.
- **JavaScript fundamentals are not yet demonstrated by Prakash himself:**
  javascript-learning exercises are intentionally unsolved scaffolds (all
  checks FAIL by design). The flagship apps were built with heavy AI
  assistance; Project 365 therefore balances building with learning and
  teach-back, so the skill becomes his, not just the output.
- **Real engineering exists to build on:** TOURISM ONE is a genuine
  Next.js/TypeScript/Supabase platform with 16 unit-test files and CI;
  Drawing-to-Model Lab, Site Balance, Local Markdown Links and the MeshLink
  simulator have real, passing tests; calculators document hand-verified
  worked examples (not yet automated).

## Repository-by-repository audit

Status scale: **Platform** (multi-user system) · **Live tool** (works, single
purpose) · **Live prototype** (demo flows, not production) · **Simulation**
(models the real thing, does not do it) · **Scaffold** (learning material) ·
**Empty** · **Profile**.

| Repository | What it actually is | Stack | Status | Tests / CI | Main gaps & opportunities |
|---|---|---|---|---|---|
| tourism-one | Nepal tourism coordination platform: public site, Smart Map, Local Connect, 4 RBAC workspaces, verification, EN/नेपाली, PWA, rule-based AI assistant | Next.js, TypeScript, React, Prisma, Supabase/PostGIS, Leaflet, Tailwind, Zod | Platform (demo mode) | 16 unit files + e2e / CI green | 70 SAMPLE destinations + 6 SAMPLE businesses must become verified data; live sign-up→report→approve flow NOT TESTED; Gemini key saved but provider 404s, assistant rule-based; README lacks live link |
| Sajilo-Sawari | Auto-rickshaw booking for Mahendranagar & Dhangadhi: passenger/driver flows, landmark booking, fare engine, map | Single-file HTML/CSS/JS, Leaflet/OSM tiles | Live prototype (title still says "Sprint 1 Prototype") | None / none | README claims Sprint 2/3 backend+payments shipped but repo has only `index.html` — repo truth must be fixed first; no backend/PWA/tests in repo; launch needs Play Console, eSewa/Khalti merchants, SMS gateway |
| sajilosite | Architectural site analysis: mapping, climate, SWOT, bubble diagrams, boards, PDF export | Single-file HTML/JS (179 KB), Leaflet, Open-Meteo, Overpass, Nominatim | Live tool | None / none | Live external APIs never tested end-to-end; demo data must stay labelled; 28 `innerHTML` uses need review; extract logic + tests |
| drawing-to-model-lab | Pavilion explorer + multi-floor builder: upload plans/elevations, trace, generate 3D model, SVG export | Vanilla JS modules, Node server | Live tool | 3 test files, 25 tests pass / no CI (example workflow only in docs/) | Aspect-ratio bug fixed locally (27 tests) but **not published** — live site still has it; enable real CI; README live link missing |
| ghar-design-studio | Parametric Nepali home plan generator: dimensioned plans, Vastu mode, aana/ropani, NPR cost | Single-file HTML/JS | Live tool | None / none | README has no clickable live-app link; plan-generation logic untested; extract + test geometry/cost math |
| mahendranagar-3d-city-twin | 3D twin of Mahendranagar from real OSM data (33,989 buildings), sun/shadow, EN/NE | Single HTML + 2.2 MB OSM data JS files | Live tool | None / none | Phone performance unverified; 3.4 MB repo payload needs loading budget/lazy data; no tests for projection/solar math |
| bhukampa-ready-ghar-nepal | Earthquake-safe home checker: visual builder, transparent risk grade, retrofit plan, EN/NE | Single-file HTML/JS | Live tool | None / none | Scoring model needs documented sources + tests; safety advice needs disclaimer review; phone check pending |
| sunpath-nepal | Sun & shadow planner: real solar math, 8 Nepali cities, winter/summer, EN/NE | Single-file HTML/JS | Live tool | None / none | Solar math should get automated tests vs known values; low ARIA usage (5); GitHub copy may lag fixed app |
| suraksha-nepal-disaster-ready | Disaster preparedness kit: guides, go-bag checklist, family plan builder, emergency numbers | Single-file HTML/JS | Live tool | None / none | Emergency numbers/content need periodic verification date; offline/PWA would fit purpose; no tests |
| lok-sewa-sub-engineer-prep | PSC Sub-Engineer prep: MCQs, formula bank, timed mock tests | Single-file HTML/JS | Live tool | None / none | Question bank accuracy/coverage is the product — needs source review; low ARIA (2); progress persistence & spaced repetition opportunity |
| meshlink-offline-disaster-messaging | Mesh messaging dashboard: store-and-forward, SOS priority, dedup, delayed sync, EN/NE | Single-file HTML/JS | Simulation (browser demo, no real radio) | None / none | Must never be presented as real Bluetooth mesh; value is UX/protocol demo feeding native meshlink |
| meshlink | Native Android offline communication: Nearby discovery, Room outbox, simulator with 10 scenarios | Java Android, Gradle, Node simulator | Experimental, not built | Simulator 25/25; Android tests written NOT RUN / CI on PR branches | No APK ever built (JDK/SDK missing); 3 open PRs + 4 sprint issues unmerged; two-phone verification pending; no encryption/identity yet — long-term advanced project |
| itihas-uncovered | Smart heritage platform for Sudurpashchim: map, 13-section documentation, 3D GLB studio, AI guide, contribution/admin workflow | TypeScript server, Supabase, SQL seed, SVG/GLB generation | Full-stack, undeployed | 1 test file / none | Scripts use Windows-only `agy-node.cmd` — not portable, cannot run in CI/Linux; no deployment/homepage; Supabase project ref in `.env.example`; admin demo passcode pattern needs real auth before public launch; last commit 13 Nov 2026 |
| pratigya-2-0-website | PRATIGYA 2.0 tech-fest site recreation with Firebase accounts/registration | Single-file HTML/JS, Firebase/Firestore rules | Live site | None / none | Replica fidelity verdicts still open; Firestore rules look careful but registration flow needs end-to-end test; event-date content will go stale |
| earthwork-quantity-calculator | Canal/road earthwork: cross-sections, end-area & prismoidal volumes, mass-haul, NPR BOQ | Single-file HTML/JS | Live tool | None / none | Worked examples documented, not automated; extract math + tests; input validation edge cases |
| concrete-boq-quantity-estimator | Concrete/brickwork/plaster quantities + BOQ in NPR | Single-file HTML/JS | Live tool | None / none | Same: automate verification cases; rate assumptions should be dated/sourced |
| surveying-level-book-calculator | Levelling field book: rise & fall + height-of-instrument with arithmetic checks | Single-file HTML/JS | Live tool | None / none | Automate the preloaded worked example as a test; CSV import/export opportunity |
| manning-flow-calculator | Open-channel flow via Manning's equation | Single-file HTML/JS + testing sample doc | Live tool | Hand-verified cases in markdown / none | Convert hand-verified cases into automated tests — best first testing exercise |
| site-balance | Site coverage, setback envelope, open space, FAR comparison | Vanilla JS modules + Node preview server | Live tool | 5 tests pass / none | Small but well-structured — good React-rebuild candidate; add CI; low ARIA (3) |
| fallingwater-3d-study-model | Interactive 3D Fallingwater study model (orbit/explode) | Single HTML, Three.js (1.19 MB file) | Live showcase | None / none | Huge single file; performance/code-splitting lesson; study-model accuracy notes |
| physics-playground | Six physics simulations from real equations | Single-file HTML/JS | Live showcase/learning | None / none | Equations could get unit tests; good teaching asset for his tutoring |
| local-markdown-links | Offline CLI checker for broken local Markdown links, JSON output | Node.js, zero dependencies | Complete small tool | 4 tests pass / none | Best small-engineering example in the account; add CI, publish usage, use as testing template |
| javascript-learning | Self-checking JS/Node exercises: basics, functions, arrays/objects, DOM, Node | Node.js exercises | Scaffold — unsolved by design | Checks FAIL until solved / none | Prakash solves these himself during Project 365 (teach-back); DOM folder lacks ready index.html |
| Smart-Heritage | — | — | **Empty repo (0 files)** | — | Duplicates itihas-uncovered concept; needs his decision: archive, merge, or repurpose. No action taken without approval |
| prakashsaud319 | GitHub profile README + SVG assets | Markdown/SVG | Profile | — | Add Project 365 + live links; keep claims matched to audited reality |

## Cross-cutting engineering debt

1. **Testing:** 19/25 repos have zero automated tests. Calculators already
   have hand-verified examples — converting them is the fastest honest win.
2. **CI:** only tourism-one and meshlink run CI. Every repo with tests should
   run them on push; every live tool should at least get a link/HTML check.
3. **Architecture:** single-file apps mix markup, styles, state and math.
   Extraction pattern (pure logic module + tests + thin UI) is proven in
   site-balance/drawing-to-model-lab/local-markdown-links — apply it repo by repo.
4. **Documentation truth:** README live links missing almost everywhere; no
   licenses; topics missing on 22/25; Sajilo Sawari claims ahead of repo.
5. **Accessibility:** ARIA usage ranges from strong (Manning 47, Sajilo 47)
   to near-zero (Lok Sewa 2, Site Balance 3, SunPath 5).
6. **Performance:** City Twin ships 2.2 MB of OSM data JS; Fallingwater is a
   1.19 MB HTML file. Both need budgets and phone verification.
7. **Security hygiene:** no committed secrets found by pattern scan; itihas
   `.env.example` exposes the Supabase project ref (not a secret, but tidy
   it); admin-demo-passcode and demo-mode patterns must not reach production.
8. **Data honesty:** TOURISM ONE SAMPLE data, SajiloSite demo data, MeshLink
   simulation labels — keep the labelling discipline, replace with verified
   data where the product claims reality.

## Priorities (improve existing before creating new)

**P0 — flagships, fix truth and finish:**
1. drawing-to-model-lab — publish the fixed bug, enable CI (Day 2)
2. Sajilo-Sawari — make repo match reality, then real backend core
3. sajilosite — test live APIs end-to-end, label/fix failures
4. ghar-design-studio — README live link, extract + test plan math
5. tourism-one — verified data replacing SAMPLE, test live auth flow
6. mahendranagar-3d-city-twin — phone performance, data loading budget

**P1 — meaningful tools, harden:** bhukampa-ready-ghar-nepal, sunpath-nepal,
suraksha-nepal-disaster-ready, lok-sewa-sub-engineer-prep, the four
calculators, site-balance, itihas-uncovered (portable scripts + deploy),
meshlink-offline demo (honest labelling) feeding native meshlink.

**P2 — showcase/learning, polish:** fallingwater-3d-study-model,
physics-playground, pratigya-2-0-website, local-markdown-links (CI + template),
javascript-learning (Prakash solves it), prakashsaud319 profile.

**P3 — decision needed:** Smart-Heritage (empty). Archive/merge/repurpose
only with Prakash's explicit approval.

## Skills baseline (honest)

- **Demonstrated in shipped work:** HTML/CSS, vanilla JavaScript DOM apps,
  Leaflet/OSM mapping, Three.js scenes, solar/geometry/engineering math in
  code, Next.js/TypeScript/Supabase platform work (AI-assisted), Git/GitHub
  basics, Vercel deployment, EN/NE bilingual UI, honest data labelling.
- **Partially demonstrated:** automated testing (6 repos), CI (2 repos),
  backend APIs/auth (TOURISM ONE, itihas), SQL/data modelling, Android/Java
  (written, never built), Python (not yet in any repo).
- **Not yet demonstrated independently:** solving JS fundamentals exercises
  unaided, React component architecture by hand, designing a REST API +
  schema from scratch, debugging production issues, code review of others'
  code. Project 365 targets exactly these, with teach-back so learning is
  verified, not assumed.
