# Roadmap — 6 Months (28 Dec 2026 → 27 Jun 2027)

## Target stack

Learn **TypeScript across the full stack first**, then Python specifically for AI work. Don't split early study time between Node.js and Python backends.

| Area | Core (must be confident) | Exposure (enough to use) |
|---|---|---|
| Frontend | React, TypeScript, Next.js (App Router), Tailwind CSS | TanStack Query, shadcn/ui |
| Backend | Node.js via Next.js route handlers / server actions, REST API design | Express or NestJS |
| Database | PostgreSQL, SQL, schema design | Supabase (auth, storage), an ORM (Drizzle or Prisma) |
| AI | LLM APIs (OpenAI / Gemini), structured outputs, tool calling, embeddings, RAG | LangChain / LangGraph |
| AI backend | Python, FastAPI | — |
| Vector search | pgvector | — |
| Engineering | Git, testing, Docker, GitHub Actions | AWS basics, logging, monitoring |
| Existing | Flutter, Dart, mobile architecture, app publishing | — |

Not in scope: ML research, model training, pure ML Engineer roles.

## Timeline at a glance

| Month | Dates | Weeks | Theme | Deliverable | Feeds project |
|---|---|---|---|---|---|
| 1 | 28 Dec – 24 Jan | 1–4 | JavaScript, TypeScript, React | Expense tracker (no backend), then a responsive dashboard consuming a public API with auth | Warm-up |
| 2 | 25 Jan – 21 Feb | 5–8 | Next.js, PostgreSQL, backend | Full-stack CRUD app with auth and roles | **ShaadiFund v1** |
| 3 | 22 Feb – 28 Mar | 9–13 | Applied AI: Python, FastAPI, LLM APIs | AI assistant that processes documents and answers questions | ShaadiFund AI assistant + **AI Document Intelligence v1** |
| 4 | 29 Mar – 25 Apr | 14–17 | RAG and agents | Production-style knowledge assistant with citations | **AI Document Intelligence v2** |
| 5 | 26 Apr – 23 May | 18–21 | Deployment and production quality | Both projects deployed with CI/CD, tests, monitoring | ShaadiFund + AI Doc Intelligence |
| 6 | 24 May – 27 Jun | 22–26 | Job readiness | Polished portfolio, active application pipeline | Warranty Vault web (stretch) |

Rather than building throwaway "CRUD app" and "AI app" exercises, the Month 2 and Month 3–4 deliverables are built as the actual portfolio projects. That way the work compounds instead of being repeated.

---

## Month 1 — JavaScript, TypeScript and React

**Dates:** 28 Dec 2026 → 24 Jan 2027 · Detailed plan: [months/01-js-ts-react/README.md](months/01-js-ts-react/README.md)

- JavaScript ES6+, closures, the event loop, async/await
- TypeScript: types, interfaces, unions, generics, narrowing
- React: components, props, state, hooks, forms, events
- Routing, API integration, reusable components
- Git/GitHub workflow (branches, PRs, meaningful commits)

**Deliverables:**
1. Expense tracker in React + TypeScript with add, edit, delete and filter (local state only)
2. Responsive dashboard that consumes a real API, with routing and login (Supabase Auth)

**Done when:** you can build a small React + TypeScript app from an empty folder without following a tutorial.

## Month 2 — Next.js and backend

**Dates:** 25 Jan → 21 Feb 2027

- Next.js App Router, server vs client components, server actions, route handlers
- PostgreSQL: tables, relationships, joins, indexes, migrations
- Authentication and authorization (role-based access)
- Validation (Zod), error handling, API security basics
- Writing the first tests (Vitest)

**Deliverable:** ShaadiFund v1 — Next.js + TypeScript + PostgreSQL/Supabase, auth with roles, payment/gift tracking, admin dashboard.

**Done when:** you can explain your schema, your auth flow, and where each piece of code runs (server or browser).

**Also start:** researching target companies (see [docs/job-strategy.md](docs/job-strategy.md)).

## Month 3 — Applied AI

**Dates:** 22 Feb → 28 Mar 2027 (5 weeks)

- Python fundamentals (enough to be productive, not exhaustive)
- FastAPI: routes, Pydantic models, async, calling it from Next.js
- OpenAI / Gemini APIs: prompting, structured outputs, function/tool calling, streaming
- Embeddings and basic vector search
- Cost, latency and failure handling for LLM calls

**Deliverables:**
1. An AI gifting assistant inside ShaadiFund (TypeScript, calls the LLM API)
2. AI Document Intelligence v1 — upload a PDF, extract text, ask questions (Python + FastAPI)

**Done when:** you have shipped an LLM feature inside a real app, not just a notebook.

## Month 4 — RAG and AI agents

**Dates:** 29 Mar → 25 Apr 2027

- RAG architecture end to end
- pgvector, chunking strategies, retrieval quality
- Answers with document citations
- Tool calling and agent workflows (LangGraph or hand-rolled)
- Conversation history
- Evaluation: a small test set of questions and expected answers

**Deliverable:** AI Document Intelligence v2 — production-style knowledge assistant with citations and an evaluation script.

**Done when:** you can explain why a given answer was retrieved, and measure whether a change made answers better or worse.

**Also start:** targeted job applications.

## Month 5 — Deployment and production quality

**Dates:** 26 Apr → 23 May 2027

- Docker (containerize the FastAPI service)
- AWS basics (one service done properly beats a tour of ten)
- GitHub Actions: lint, test, build, deploy
- Automated tests on critical paths
- Logging, error monitoring (e.g. Sentry), performance and security checks

**Deliverable:** ShaadiFund and AI Document Intelligence deployed with working CI/CD, live demo links, and READMEs with architecture diagrams.

**Done when:** a push to `main` runs tests and deploys without manual steps.

## Month 6 — Job readiness

**Dates:** 24 May → 27 Jun 2027 (5 weeks)

- Data structures and algorithms (ongoing light practice from Month 1 makes this a review, not a cram)
- Frontend and backend interview practice
- System design fundamentals
- Resume and LinkedIn repositioning
- GitHub portfolio cleanup
- Stretch: Warranty Vault web dashboard + AI receipt extraction alongside the existing Flutter app

**Deliverable:** three polished projects (ShaadiFund, AI Document Intelligence, Warranty Vault) and an active international application pipeline.

---

## Running in the background every month

| Activity | Cadence |
|---|---|
| DSA practice (easy → medium) | ~1 hr/week from Month 1 |
| Flutter / mobile applications | Throughout |
| Full-stack / AI applications | 3–5/week in Months 1–2, 5–8 in Months 3–4, 8–12 in Months 5–6 |
| Weekly review + journal | Every Sunday |
| Re-plan next month | Last Sunday of each month |

## Success criteria at the end of 6 months

- Can build, explain, test and deploy a full-stack AI-powered product end to end
- Two deployed portfolio projects with live demos and clean READMEs
- Resume positioned as "Software Engineer — Mobile, Full-Stack & AI"
- Eligible for at least three role categories: Mobile, Full-Stack, AI Application Developer

Landing an international remote job is the target, not a guarantee. A credible portfolio and the ability to compete for more roles is the realistic outcome.
