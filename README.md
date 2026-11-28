# Optima

**A goal-aware bloodwork interpretation engine.** Enter lab results once and see them scored against evidence-cited optimal ranges, rolled up into four outcomes: Live Longer, Move Freely, Think Sharper, Look Better. Save multiple tests and watch the trends.

**Live demo:** https://optima-project.vercel.app

> Portfolio snapshot of a production-grade full-stack app. It is an information tool, not a medical service or device, and nothing in it is medical advice. Do not use it to make health decisions.

![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178c6) ![Next.js 16](https://img.shields.io/badge/Next.js-16-black) ![Tests](https://img.shields.io/badge/tests-39%20passing-brightgreen)

---

## What makes it interesting

**1. A deterministic, auditable scoring engine, deliberately with no LLM in the loop.**
In a health context, a number has to be explainable and reproducible. Scoring is pure TypeScript functions over a curated dataset, so the same input always gives the same output, and every output traces back to a citation.

- Two-sided markers score 100 inside the optimal band and decay linearly to 0 one range-width past each edge. One-sided markers decay past their bound.
- Cluster score is a tier-weighted average (Essential 4, Supporting 2, Context 1) over entered markers only. Missing data lowers confidence instead of silently lowering the score.
- A coverage model turns "how many of the important markers did you enter" into a confidence level shown to the user.
- Multi-test trends reuse the same engine. There is no second scoring path to drift out of sync.

**2. An evidence-first dataset.**
35 markers, 93 per-cluster optima, each carrying a published citation, a plain-English rationale, an evidence-strength grade, and a flag where blood is a weak substrate and a non-blood predictor is more appropriate. The same marker can carry different optima per outcome (ferritin for endurance is not ferritin for cognition), which is the core product idea.

**3. Honest unit handling and validation.**
Conversions for HbA1c (mmol/mol and %), glucose, LDL, creatinine and bilirubin, with plausibility bounds, decimal-precision checks and daily limits enforced server-side.

**4. Security and privacy as defaults, not afterthoughts.**
- Postgres row-level security: users can only ever read or write their own tests and entries.
- Edits go through a single-transaction RPC (`security invoker`) that re-checks ownership before replacing entries.
- Strict response headers: CSP with an explicit origin allowlist, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`.
- Email OTP auth (no passwords to leak), session refresh and route protection in Next.js 16 `proxy.ts`.
- Session replay is masked on sensitive fields with `data-ph-mask`.
- Dev-only login shortcut is gated on both `NODE_ENV` and an explicit env flag.

**5. Built with an agent-driven workflow, with guardrails.**
The product was built with AI coding agents (Claude Code and Cursor) working inside a written operating system for the repo:

- [`CLAUDE.md`](CLAUDE.md) and [`AGENTS.md`](AGENTS.md) encode hard rules agents must follow. Examples: never invent a marker optimum, never use diagnostic language, only two verbatim disclaimers, banned libraries, a "verify before refactoring" protocol.
- A single source of truth ([`docs/Bloodwork_Source_of_Truth.md`](docs/Bloodwork_Source_of_Truth.md)) constrains what the data layer may contain.
- An append-only [decision log](DECISIONS.md) records why each architectural and product choice was made, so a fresh agent session can resume without replaying history.
- Scoped Cursor rules in [`.cursor/rules`](.cursor/rules) split the engine, UI and project-core constraints.

The "verify, don't trust" section in `CLAUDE.md` came from a real failure: a cleanup audit made several confident false claims (dead code that was used, "anti-patterns" that were the library's official API), so the repo now requires grep-level verification before any "dead code" deletion or "anti-pattern" fix.

---

## Architecture

```mermaid
flowchart LR
    A[Entry form<br/>client] -->|server action| B[Validation<br/>bounds, precision, limits]
    B --> D[(Postgres + RLS<br/>Supabase)]
    D --> E[Loaders<br/>server components]
    E --> F[Scoring engine<br/>score.ts + unit conversion]
    E --> G[Trend engine<br/>trends.ts]
    G --> F
    F --> H[Cluster rings,<br/>range bars, drill-downs]
    G --> I[Trend charts,<br/>sparklines]
    J[(markers.json<br/>35 cited markers)] --> F
```

- **Server components by default.** Client components only where interactivity needs them. Data loads in async server components with no `useEffect` fetching.
- **Server actions for every mutation**, with validation on the server regardless of what the client did.
- **Engine and UI are separate.** `lib/engine` has no React and no I/O, which is why it is the part with the unit tests.

## Stack

Next.js 16 (App Router) · TypeScript strict · Supabase (Postgres, email OTP, RLS) · Tailwind CSS v4 · shadcn/ui on Base UI · Recharts · Vitest · PostHog and Vercel Analytics

## Project layout

```
app/            Routes: landing, auth, dashboard, test entry, results, cluster drill-down, methodology, FAQ, legal
components/     UI by feature: entry, results, landing, analytics, auth
lib/engine/     Scoring + trend engine and unit tests
lib/utils/      Unit conversion, input validation, tests
lib/actions/    Server actions (auth, tests)
data/           markers.json (cited dataset), panels.json (preset panels)
supabase/       SQL migrations: schema, RLS, grants, RPC
docs/           Source of truth, schema contracts, design system, run guide
```

## Run it locally

```bash
npm install
cp .env.example .env.local   # add your own Supabase URL and publishable key
npm run dev
```

Full setup, including applying the migrations, is in [`docs/RUN.md`](docs/RUN.md).

```bash
npm test         # 39 tests: scoring engine, trends, unit converters, validation
npm run lint
npm run build
```

## Docs

| File | Purpose |
|------|---------|
| [`docs/Bloodwork_Source_of_Truth.md`](docs/Bloodwork_Source_of_Truth.md) | Canonical marker taxonomy, tiers and optima |
| [`docs/EVIDENCE-SOURCES.md`](docs/EVIDENCE-SOURCES.md) | Published sources behind cluster-specific optima |
| [`docs/SCHEMA.md`](docs/SCHEMA.md) | Data contracts for `markers.json` and `panels.json` |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Design tokens and component specs |
| [`DECISIONS.md`](DECISIONS.md) | Append-only decision log |

## Notices

- Ranges shown are descriptive associations from population-level evidence, not personalised clinical targets.
- Source is shared for portfolio review. All rights reserved unless a license file says otherwise.
