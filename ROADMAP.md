# Roadmap — 6 Months (28 Dec 2026 → 27 Jun 2027)

Built from current job-market data. See [docs/market-research.md](docs/market-research.md) for the evidence, and [docs/portfolio-projects.md](docs/portfolio-projects.md) for full project specs.

## Target stack

**TypeScript across the full stack first**, then Python for AI/RAG. Flutter stays as your existing specialisation, now with AI.

| Area | Core (must be confident) | Exposure (enough to use) |
|---|---|---|
| Frontend | React, TypeScript, Next.js (App Router), Tailwind CSS | TanStack Query, shadcn/ui |
| Backend | Next.js route handlers / server actions, REST API design, FastAPI | Express |
| Database | PostgreSQL, SQL, schema design, pgvector | Supabase (auth, realtime, storage), Drizzle ORM |
| AI application | LLM APIs, structured output, tool calling, streaming, embeddings, RAG | Vercel AI SDK, prompt caching |
| AI production | **Evals, tracing/observability, guardrails, MCP** | Langfuse, LangGraph |
| Mobile + AI | Flutter, Dart, Firebase AI Logic | On-device models (Gemma via LiteRT-LM), Genkit Dart |
| Engineering | Git, testing (Vitest, Playwright, pytest), CI with GitHub Actions, Docker | AWS (S3 + one compute service), Sentry |
| Ways of working | **AI-assisted development**: plan, generate, review, verify, explain | Cursor / Claude Code agent workflows |

Out of scope: model training, Kubernetes, Go, pure ML Engineer roles.

## Timeline at a glance

| Month | Dates | Weeks | Theme | Project deliverable |
|---|---|---|---|---|
| 1 | 28 Dec – 24 Jan | 1–4 | JavaScript, TypeScript, React | Expense tracker + API dashboard (warm-ups) |
| 2 | 25 Jan – 21 Feb | 5–8 | Next.js, PostgreSQL, testing, CI/CD | **Pulseboard v1**: multi-tenant SaaS, deployed |
| 3 | 22 Feb – 28 Mar | 9–13 | Applied AI in TypeScript + Flutter AI | **Pulseboard v2** (AI features) + **Lens** (Flutter AI app) |
| 4 | 29 Mar – 25 Apr | 14–17 | Python, RAG, evals, Docker | **DocPilot v1**: RAG with citations and evals in CI |
| 5 | 26 Apr – 23 May | 18–21 | MCP, agents, guardrails, AWS | **DocPilot MCP server** + **Remote Radar** agent |
| 6 | 24 May – 27 Jun | 22–26 | Job readiness | Polished portfolio, case studies, active applications |

**Shipping is continuous.** Every project is deployed with CI from its first week. There's no separate "deployment month", because that's how teams actually work.

---

## Month 1 — JavaScript, TypeScript and React

**Dates:** 28 Dec 2026 → 24 Jan 2027 · Detailed plan: [months/01-js-ts-react/README.md](months/01-js-ts-react/README.md)

- JavaScript ES6+, closures, the event loop, async/await
- TypeScript: types, interfaces, unions, generics, narrowing
- React: components, props, state, hooks, forms, effects
- Routing, data fetching, reusable components, Tailwind
- Git/GitHub workflow (branches, PRs, meaningful commits)

**Deliverables:** expense tracker (built without AI help, to lock in fundamentals), then an API dashboard with auth (built with an AI agent using the plan → review → verify loop).

**Done when:** you can build a small React + TypeScript app from an empty folder without a tutorial, and explain every line.

## Month 2 — Next.js, PostgreSQL, testing → Pulseboard v1

**Dates:** 25 Jan → 21 Feb 2027

- Next.js App Router: server vs client components, server actions, route handlers
- PostgreSQL: schema design, relationships, joins, indexes, migrations (Drizzle)
- Multi-tenancy and authorization (org-scoped data, roles, row-level security)
- Validation (Zod), error handling, API security basics
- Realtime updates (Supabase Realtime)
- Testing: Vitest (unit), Playwright (one end-to-end happy path)
- GitHub Actions CI (lint, type-check, test) + deploy on merge

**Deliverable:** Pulseboard v1, live with CI. See [spec](docs/portfolio-projects.md#1-pulseboard--feedback--roadmap-saas-canny--featurebase-style).

**Done when:** you can explain your schema, how one organization can never see another's data, and where each piece of code runs.

## Month 3 — Applied AI in TypeScript + Flutter AI → Pulseboard v2, Lens

**Dates:** 22 Feb → 28 Mar 2027 (5 weeks)

**Weeks 9–12: LLMs inside Pulseboard (TypeScript)**
- How LLMs behave: tokens, context windows, temperature, cost, latency, failure modes
- Vercel AI SDK: `generateText` / `streamText`, structured output with Zod, tool calling, `useChat`
- Embeddings and similarity search with pgvector (duplicate detection)
- Prompt design and versioning; prompt caching for cost
- **Tracing** every LLM call (Langfuse): latency, tokens, cost per organization
- First small evals: a labelled set for auto-triage accuracy

**Week 13: Lens (Flutter)**
- Firebase AI Logic, structured output into Dart models, hybrid on-device/cloud inference, App Check

**Deliverables:** Pulseboard v2 with four AI features; Lens published to a Play Store testing track.

**Done when:** you've shipped LLM features in a real web app *and* a real mobile app, and can show traces and cost per request.

## Month 4 — Python, RAG and evals → DocPilot v1

**Dates:** 29 Mar → 25 Apr 2027

- Python for a working developer (1 week): types, venv/uv, packages, async, pytest
- FastAPI: routes, Pydantic models, dependency injection, background tasks
- RAG end to end: crawling, cleaning, chunking strategies, embeddings, metadata
- **Hybrid search** (pgvector + Postgres full-text) and reranking
- Answers with citations; refusing when retrieval confidence is low
- **Evals:** retrieval hit rate, faithfulness, answer quality; run in CI and fail the PR if scores drop
- Docker for the FastAPI service; S3 for raw documents

**Deliverable:** DocPilot v1, live, with a public eval score in the README.

**Done when:** you can show a metric that improved after a specific change (e.g. hybrid search or a new chunk size), and explain why.

## Month 5 — MCP, agents and guardrails → DocPilot MCP, Remote Radar

**Dates:** 26 Apr → 23 May 2027

**Week 18: MCP**
- Model Context Protocol concepts: tools, resources, transports
- DocPilot as an MCP server, used from Cursor/Claude Code, with a recorded demo

**Weeks 19–21: Remote Radar agent**
- Agent loops vs workflows; when *not* to use an agent
- LangGraph: state, checkpoints, human-in-the-loop interrupts, scheduled runs
- Tool design: narrow tools, typed inputs/outputs, idempotency
- **Guardrails:** schema validation, step and cost limits, grounding drafts in source text
- **Observability and evals** for multi-step runs
- AWS: deploy one scheduled service properly (IAM, secrets, logs)

**Deliverables:** DocPilot MCP server + demo video; Remote Radar running daily on AWS.

**Done when:** you can trace a single agent run step by step and explain each decision it made.

## Month 6 — Job readiness

**Dates:** 24 May → 27 Jun 2027 (5 weeks)

- **AI-assisted interview practice:** timed builds with an agent while narrating (the DoorDash-style format), take-home + walkthrough rehearsals
- System design fundamentals, plus **LLM system design** (RAG at scale, caching, evals, cost control)
- A case-study write-up per project: problem, architecture, trade-offs, metrics
- Resume and LinkedIn repositioning; GitHub cleanup (pinned repos, READMEs, demo videos)
- DSA review (light; for companies that still use it)
- Run your real job search through Remote Radar
- Stretch: Remote Radar Flutter companion app

**Deliverable:** four portfolio projects with live demos, case studies, and an active international application pipeline.

---

## Running in the background every month

| Activity | Cadence |
|---|---|
| Interview prep (Sunday hour) | Month 1: DSA. From Month 2: alternate weeks between DSA (easy/medium patterns) and a timed AI-assisted build |
| Flutter / mobile applications | Throughout. Your strongest card right now |
| Full-stack / AI applications | 3–5/week in Months 1–2, 5–8 in Months 3–4, 8–12 in Months 5–6 |
| Build in public | One short LinkedIn/X post or blog note per month about something you built or measured |
| Weekly review + journal | Every Sunday |
| Re-check market data and re-plan next month | Last Sunday of each month |

## Success criteria at the end of 6 months

- Can build, test, deploy and *measure* (evals, traces) a full-stack AI product end to end
- Four portfolio projects, each proving one role, with live demos and case studies
- Comfortable in AI-assisted interviews: plans first, verifies output, explains trade-offs
- Eligible for at least four role categories: Mobile (+AI), Full-Stack, AI Engineer, AI Agent Engineer

Landing an international remote job is the target, not a guarantee. A credible, measurable portfolio and the ability to compete for many more roles is the realistic outcome.
