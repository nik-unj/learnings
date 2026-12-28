# Market Research — December 2026

Why the roadmap and projects look the way they do. Re-check these sources at each month boundary; if a trend has shifted, update the next month's plan.

## 1. Full-stack roles: React + TypeScript are the core, AI is now expected

| Skill | Share of full-stack postings | Source |
|---|---|---|
| React | 63–73% | [Katori](https://katori.ai/skills-for/full-stack-engineer), [Kairos](https://kairos.dhiti.dev/tools/in-demand-ai-skills/fullstack) |
| TypeScript | 53–63% (required in 91% of those) | Katori, Kairos |
| Python | 33–56% | Katori, Kairos |
| LLMs | 38% | Kairos |
| AWS | 30–34% | Kairos, [Matcha](https://matcha.fm/jobs/full-stack-engineer/us) |
| PostgreSQL | 26–33% | Kairos, Matcha |
| Agentic AI | 27% | Kairos |
| CI/CD | 21–43% | Kairos, [InterviewStack](https://interviewstack.io/blog/fullstack-developer-skills-companies-want-2026) |
| Next.js | 10–12% (but 87% of Next.js jobs also want React) | [Katori](https://katori.ai/skills/next-js) |

- 54% of full-stack postings mention AI somewhere. Many also ask for day-to-day experience with AI coding tools. (InterviewStack)
- About 21% of full-stack postings are remote, among the highest of any engineering title. (Katori)

**Takeaway:** React + TypeScript + PostgreSQL + one cloud is the baseline. LLM integration is the differentiator. Next.js is a convenient way to learn full-stack React, not something to sell on its own.

## 2. AI engineering roles: production skills, not model training

| Skill | AI Engineer postings | AI Agent Engineer postings |
|---|---|---|
| Python | 51–60% | 60% |
| Evals | 23–65% | 35% |
| Agents / tool calling | 41–50% | 33% (tool calling) |
| Observability / tracing | 36% | 42% |
| RAG / retrieval | 41% | 38% |
| TypeScript | 26–28% | 34% |
| MCP | 7–20% | 27% |
| Guardrails | — | 22% |
| PyTorch / TensorFlow | 23% | 8% |

Sources: [AI Career Atlas](https://aicareeratlas.com/roles/ai-engineer/), [Role Facts](https://rolefacts.com/role/ai-engineer/), [AgenticCareers](https://agenticcareers.co/blog/ai-agent-engineer-skills-340-job-ads), [Agentic AI Jobs Index](https://www.getreadyforagents.com/jobs/skills/)

- "An AI Agent Engineer ad reads like a software engineering ad with a model in the loop. If you come from backend or full-stack work, most of the list is closer to what you already do than to model training." (AgenticCareers)
- MCP is the fastest-rising protocol in agent roles (23–27%), named more often than vector databases (17%).
- LangChain (8%) and LangGraph (6%) are the most-named agent frameworks, but far behind MCP, evals and tracing.

**Takeaway:** Evals, tracing, MCP and guardrails must be in the plan. Frameworks are optional. Python is the main language for AI roles and TypeScript is the second.

## 3. AI tooling in TypeScript

- **Vercel AI SDK** (`ai`, v7) is the dominant TypeScript LLM toolkit: streaming chat UIs (`useChat`), structured output, tool loops (`ToolLoopAgent`), and many model providers. It runs anywhere, not only on Vercel. ([fp8.co comparison](https://fp8.co/articles/vercel-ai-sdk-vs-langchain-js))
- **LangGraph** is the choice for long-running, stateful agents with human approval steps. Many teams use both.

**Takeaway:** Learn LLM concepts first with the AI SDK inside a TypeScript product. Use Python + FastAPI for RAG. Pick up LangGraph for the agent project, where durable state and human approval actually matter.

## 4. Interviews: AI-assisted, project-based

- DoorDash replaced its coding rounds with a 60-minute AI-assisted working session using your own IDE and agents (Cursor, Claude Code, Codex). It's scored on orientation, verifying AI output, debugging, scope and communication. ([DoorDash](https://careersatdoordash.com/blog/doordash-is-rebuilding-its-engineering-interviews-around-ai/))
- A startup CTO: "All the traditional tech screen coding questions are gone entirely." They use take-homes built with coding agents, followed by a discussion of the trade-offs. ([Business Insider](https://www.businessinsider.com/ai-startup-cto-explains-shift-in-engineering-hiring-2026-4))
- The common format is a short take-home, then a live walkthrough and extension. Interviewers assume you used AI and assess judgement, verification and communication. ([Leopard](https://leopard.fyi/blog/technical-assessment-trends-in-2026), [Omnea](https://www.omnea.co/blog/ai-in-our-programming-interviews))

**Takeaway:** Practising "plan, generate with an agent, review, verify, explain" is now an interview skill in its own right. Keep DSA light: Indian product companies and some large tech firms still use it, but international startups mostly don't.

## 5. Flutter is going AI-native too

- Flutter 3.44 added a Dart/Flutter MCP server, "Agentic Hot Reload", Firebase AI Logic (call Gemini directly from the app, with on-device/cloud hybrid inference), Genkit Dart, the GenUI SDK, and on-device Gemma 4 through LiteRT-LM. ([Flutter blog](https://flutter.dev/blog/whats-new-in-flutter-3-44), [Firebase AI Logic](https://firebase.google.com/products/firebase-ai-logic))
- Flutter demand is growing: about 3,200 postings in 90 days, weekly volume up from 158 to 199. India has the largest share (990), the US is second (445). ([Get U Hired](https://getuhired.co/insights/tech/flutter/))

**Takeaway:** "Flutter + AI" is the quickest win, because it uses your existing stack and makes you more hireable right now. A small Flutter AI app belongs early (Month 3), not as a stretch goal at the end.

## Out of scope (deliberately)

Kubernetes (14–26%), Go (16–31%) and model training (PyTorch, fine-tuning, RL) are real demand, but they're either platform specialisations or ML-research territory. They don't fit a 6-month, 12 hrs/week plan aimed at product engineering.
