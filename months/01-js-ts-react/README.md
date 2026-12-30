# Month 1 — JavaScript, TypeScript and React

**Dates:** Mon 28 Dec 2026 → Sun 24 Jan 2027 (Weeks 1–4)
**Budget:** ~12 hrs/week, as 6 sessions (see [weekly routine](../../docs/weekly-routine.md))

## Outcomes

By the end of this month you should be able to:

- Write modern JavaScript confidently, including async code, and explain the event loop
- Use TypeScript in strict mode: interfaces, unions, generics, narrowing
- Build a React app from an empty folder: components, state, effects, forms, routing, data fetching
- Style responsively with Tailwind CSS
- Ship it: Git branches, a README, and a live deploy

## Deliverables

| # | Deliverable | Due | Folder |
|---|---|---|---|
| 1 | **Expense tracker:** React + TypeScript, add, edit, delete, filter, persisted to localStorage, no backend. Built in **learning mode** (no AI writing code) | Sat 16 Jan | `exercises/expense-tracker/` |
| 2 | **Responsive dashboard:** routing, real API data, loading/error states, login via Supabase Auth, deployed. Built in **building mode** (with a coding agent: plan → review → verify) | Sun 24 Jan | `exercises/dashboard/` |

Dashboard API, pick one in Week 4: GitHub REST API (repos/languages stats) is the best fit, because it's a dev audience and good practice for Pulseboard's dashboards next month.

The two modes are explained in [weekly-routine.md](../../docs/weekly-routine.md#using-ai-coding-tools). Building the first deliverable by hand and the second with an agent shows you the difference, and gives you the habits interviewers now look for.

## Flutter → React concept map

You already know most of these ideas. You're learning new names and syntax, not new concepts.

| Flutter / Dart | React / TypeScript |
|---|---|
| Widget | Component (a function returning JSX) |
| `StatelessWidget` constructor params | Props |
| `StatefulWidget` + `setState` | `useState` |
| `initState` / `dispose` | `useEffect` (and its cleanup function) |
| `InheritedWidget` / Provider / Riverpod | Context / Zustand |
| `FutureBuilder` / `StreamBuilder` | `useQuery` (TanStack Query) |
| Navigator / go_router | React Router (now), Next.js routing (Month 2) |
| `Future<T>` / `async`/`await` | `Promise<T>` / `async`/`await` |
| `pubspec.yaml` / pub | `package.json` / npm |
| Sound null safety | `strict: true` + `strictNullChecks` |
| `ListView.builder` + keys | `array.map()` + `key` prop |

## Session plan

Sessions 1–4 are Mon–Thu (1.5 hrs). Session 5 is Saturday (3 hrs). Session 6 is Sunday (3 hrs: ~1.5 hrs build, ~1 hr DSA, ~30 min weekly review). Friday is rest/catch-up.

### Week 1 (28 Dec – 3 Jan): JavaScript foundations

| Session | Focus | Output |
|---|---|---|
| Mon | Setup: Node LTS, Git, editor. JS basics: `let`/`const`, types, functions, arrow functions, comparing with Dart | ✅ [Lesson 1](lessons/01-js-for-dart-devs.md) + `exercises/js/01-basics/` |
| Tue | Arrays and objects, `map`/`filter`/`reduce`, destructuring, spread/rest | ✅ [Lesson 2](lessons/02-arrays-objects.md) + `exercises/js/02-arrays-objects/` |
| Wed | Scope, closures, `this`, ES modules (`import`/`export`) | ✅ [Lesson 3](lessons/03-scope-closures-modules.md) + `exercises/js/03-scope-closures/` |
| Thu | Event loop, promises, `async`/`await`, `fetch`, error handling | ✅ [Lesson 4](lessons/04-async-fetch.md) + `exercises/js/04-async/` |
| Fri | Rest (New Year) | — |
| Sat | Practice: 10 exercises mixing everything from this week | `exercises/js/` |
| Sun | DSA: arrays + hash maps (2–3 easy). Weekly review | `journal/2026-W53.md` |

### Week 2 (4 – 10 Jan): TypeScript, then React basics

| Session | Focus | Output |
|---|---|---|
| Mon | TS: primitive types, interfaces vs `type`, unions, literal types, narrowing | Lesson + exercises |
| Tue | TS: generics, utility types (`Partial`, `Pick`, `Record`), typing async functions, `tsconfig` strict mode | Typed utility functions |
| Wed | Convert Week 1 exercises to TypeScript; fix every type error without `any` | `exercises/ts/` |
| Thu | React with Vite + TS: components, JSX, props. Read "Thinking in React" on react.dev | Static component tree |
| Sat | `useState`, events, lists and keys, conditional rendering. **Start expense tracker:** add + list | `exercises/expense-tracker/` |
| Sun | Expense tracker: edit + delete. DSA: strings (2–3 easy). Weekly review | `journal/2027-W01.md` |

### Week 3 (11 – 17 Jan): React depth → Deliverable 1

| Session | Focus | Output |
|---|---|---|
| Mon | Controlled forms and validation. Tracker: filter by category and date range | Filtering works |
| Tue | `useEffect`, persisting to localStorage. Read "You Might Not Need an Effect" | Data survives reload |
| Wed | Lifting state, `useReducer`, Context. Refactor tracker to a reducer | Cleaner state logic |
| Thu | Tailwind CSS, responsive layout. Style the tracker for mobile and desktop | Responsive UI |
| Sat | Basic tests (Vitest + React Testing Library) for the reducer and one component. README with screenshots. Deploy (Vercel/Netlify) | ✅ **Deliverable 1** |
| Sun | DSA: two pointers (2–3 easy). Weekly review | `journal/2027-W02.md` |

### Week 4 (18 – 24 Jan): Routing, data, auth → Deliverable 2

| Session | Focus | Output |
|---|---|---|
| Mon | Switch to building mode: write a short plan (`PLAN.md`: screens, routes, data) before prompting any agent. React Router: routes, nested layouts, URL params | Plan + routed skeleton |
| Tue | Data fetching with TanStack Query: loading, error and empty states | Real data on screen |
| Wed | Supabase Auth: sign up, login, logout, protected routes | Auth works |
| Thu | Reusable components (cards, tables), one chart (Recharts) | Dashboard views |
| Sat | Responsive polish, deploy. README including a "How I used AI" section: what the agent wrote, what you changed, how you verified it | ✅ **Deliverable 2** |
| Sun | **Month 1 retrospective**, update [PROGRESS.md](../../PROGRESS.md), draft the Month 2 folder. DSA: review the week's problems | `journal/2027-W03.md` |

## Resources for this month

- [javascript.info](https://javascript.info/) — Part 1 chapters 1–6 and 11 (Promises, async/await)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) — "Everyday Types" through "Generics"
- [react.dev/learn](https://react.dev/learn) — the full Learn section, in order
- [Tailwind CSS docs](https://tailwindcss.com/docs) — as needed
- [TanStack Query docs](https://tanstack.com/query/latest/docs/framework/react/overview) — Overview + Quick Start
- [Supabase Auth with React](https://supabase.com/docs/guides/auth/quickstarts/react)

## End-of-month checklist

- [ ] Can explain closures, the event loop and `async`/`await` in your own words
- [ ] All exercises type-check under `strict` with no `any`
- [ ] Expense tracker deployed with a README and tests
- [ ] Dashboard deployed with routing, real data and auth
- [ ] At least 20 commits this month across sessions
- [ ] 4 journal entries written
- [ ] Can explain every line of the agent-built dashboard
- [ ] Month 2 plan (Pulseboard v1) drafted in `months/02-nextjs-pulseboard/README.md`
