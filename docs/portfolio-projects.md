# Portfolio Projects

Four new projects, each chosen to (a) force you to learn a skill that shows up in job posts and (b) prove one specific role to a hiring manager. Together they cover every title in [job-strategy.md](job-strategy.md). The reasoning behind the choices is in [market-research.md](market-research.md).

| # | Project | Proves you can be a… | Core new skills | When |
|---|---|---|---|---|
| 1 | **Pulseboard**: feedback and roadmap SaaS with AI insights | Full-Stack / Product Engineer | Next.js, PostgreSQL, multi-tenancy, RBAC, realtime, CI/CD, AI SDK, embeddings | Months 2–3 |
| 2 | **Lens**: Flutter app with hybrid on-device/cloud AI | Mobile + AI Engineer | Firebase AI Logic, structured output, on-device Gemma, offline-first | Month 3 (1 week) |
| 3 | **DocPilot**: docs assistant with citations, evals and an MCP server | AI Engineer | Python, FastAPI, RAG, hybrid search, evals in CI, Docker, MCP | Months 4–5 |
| 4 | **Remote Radar**: job-hunting agent with human approval | AI Agent Engineer | Agents, tool calling, LangGraph, guardrails, tracing, scheduled jobs, AWS | Months 5–6 |

Old project ideas (ShaadiFund, Warranty Vault) are dropped. They overlapped with each other and taught less that's new. Your Flutter apps stay on the resume under work experience.

---

## 1. Pulseboard — Feedback & roadmap SaaS (Canny / Featurebase style)

**Months 2–3** · Next.js + TypeScript + PostgreSQL · `projects/pulseboard/`

Companies collect feature requests from users, users vote, and the team publishes a roadmap and changelog. It's a real, recognisable SaaS category that hiring managers understand immediately, and it uses every pattern product teams build every day.

**v1 — Full-stack (Month 2)**
- Organizations (multi-tenant), invitations, roles: owner / admin / member
- Public boards per organization: post feedback, upvote, comment
- Status workflow (Under review → Planned → In progress → Shipped), public roadmap, changelog
- Realtime vote and comment updates (Supabase Realtime, so your WebSocket experience transfers)
- Email notifications when a post you voted on ships
- Tests on the critical paths, CI on every push, deployed from day one
- Stretch: Stripe subscriptions in test mode (free vs pro plan limits)

**v2 — AI features (Month 3)**
- **Duplicate detection:** embed each new post and suggest similar existing posts before submit (pgvector)
- **Auto-triage:** structured output tags each post with category, sentiment and urgency
- **Weekly insights digest:** LLM summarises themes across the week's feedback
- **"Ask your feedback" chat:** streaming chat with tool calling (query posts, votes and trends from the DB)
- Tracing for every LLM call (Langfuse), cost per organization, rate limits

**Why it's a strong learning project:** multi-tenancy and authorization are where most junior full-stack code goes wrong. Doing it right is a real signal. The AI features come from a real need, so they don't look bolted on.

## 2. Lens — Flutter + hybrid AI (quick win on your home turf)

**Month 3, Week 13** · Flutter + Firebase AI Logic · `projects/lens/`

Point the camera at a receipt, bill, business card or product label, and get clean structured data you can search, export and act on.

- Gemini via Firebase AI Logic with **structured output** (typed JSON schema → Dart models)
- **Hybrid inference:** on-device model when available, cloud fallback otherwise, and a visible indicator of which one ran
- Offline-first local store, then sync
- App Check to protect the API, Server Prompt Templates so prompts aren't shipped in the app
- Published to the Play Store (internal testing track at minimum)

**Why:** in one week it moves your current title from "Flutter Developer" to "Flutter Developer with production AI features". That helps the applications you can send *now*, and it's the first AI project you'll ship, in a stack you already know.

## 3. DocPilot — Docs assistant with citations, evals and MCP

**Months 4–5** · Python + FastAPI + PostgreSQL/pgvector + Next.js · `projects/docpilot/`

Point it at any documentation site (e.g. a popular open-source library). It crawls and indexes the docs, then answers developer questions with **citations to the exact sections**. Developers are the audience, so technical interviewers can try it themselves.

**v1 — RAG (Month 4)**
- Ingestion pipeline: crawl → clean → chunk → embed → store (with re-indexing when pages change)
- **Hybrid search:** vector similarity + PostgreSQL full-text search, then reranking
- Answers stream with inline citations linking to the source page and heading
- "I don't know" when retrieval confidence is low, instead of making something up
- **Eval suite:** 30–50 question/expected-answer pairs, scored for retrieval hit rate, faithfulness and answer quality. Runs in CI, and a PR fails if scores drop
- FastAPI service in Docker, raw documents in S3, Next.js frontend

**v2 — MCP server (Month 5, Week 18)**
- Expose DocPilot as an **MCP server** (`search_docs`, `get_page`) so Cursor, Claude Code or any MCP client can query it
- Demo: a coding agent answering a question using your server, in a short screen recording

**Why:** RAG, evals, MCP and Python together match the most-requested AI engineering skills. A public eval score that you can show improving between versions is something few candidates have.

## 4. Remote Radar — Job-hunting agent with human approval

**Months 5–6** · TypeScript or Python + LangGraph + PostgreSQL · `projects/remote-radar/`

An agent that runs daily, finds remote roles that hire from India, scores them against your resume, and drafts tailored application notes. Nothing gets sent without your approval. You'll use it for your own job search in Month 6, so it gets real-world testing.

- Sources via public APIs/RSS only (Remote OK API, We Work Remotely RSS, HN "Who is hiring" via Algolia API). Respect each site's terms; no scraping behind logins
- **Tools:** fetch listings, extract structured job data, check location eligibility, score fit against your resume, draft a cover note, save to the tracker
- **Durable workflow** (LangGraph): scheduled runs, pause for **human approval**, resume later
- **Guardrails:** schema validation on every tool output, no hallucinated company facts (drafts must cite the job post), cost and step limits
- **Tracing and evals:** every run traced; an eval set of labelled jobs measures the precision of "eligible from India" and fit scoring
- Small dashboard: today's matches, approve/reject, application pipeline
- Deployed on AWS (one service done properly, e.g. scheduled container on ECS/App Runner, or Lambda + EventBridge)
- Stretch: Flutter companion app to approve or reject matches from push notifications

**Why:** agents, tool calling, observability and guardrails are the core of the fastest-growing role category. Being able to say "I built the agent I used to find this job" is a memorable interview story.

---

## The "production-quality" bar

Pulseboard and DocPilot must meet all of these. Lens and Remote Radar should meet most:

- [ ] Authentication and authorization
- [ ] Input validation on client and server
- [ ] Loading, empty and error states everywhere
- [ ] Automated tests on critical paths; evals for any AI feature
- [ ] CI pipeline (lint, type-check, test, evals) on every push
- [ ] Deployed with a live demo link and demo credentials
- [ ] Tracing and error monitoring in production
- [ ] README: problem, 2-minute demo video, architecture diagram, tech choices and trade-offs, what AI tools you used and how you verified their output, how to run locally

## If a project doesn't excite you

Motivation matters more than the exact idea. Keep the skill set and swap the domain:

| Instead of | Alternative that teaches the same skills |
|---|---|
| Pulseboard | Multi-tenant appointment booking SaaS for clinics or salons (orgs, roles, realtime slots, payments, AI scheduling assistant) |
| Lens | Flutter voice-notes app: on-device transcription, then AI summaries and action items |
| DocPilot | Contract / policy Q&A for small businesses, with clause-level citations |
| Remote Radar | Personal finance agent that categorises bank-statement PDFs and flags anomalies, with approval before any action |
