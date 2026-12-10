# RUN

How to run Optima locally.

Live: **https://optima-project.vercel.app**

---

## Prerequisites

- Node.js 20+
- Supabase cloud project ([supabase.com](https://supabase.com))
- (Optional) PostHog project for product analytics
- (Optional) Tally workspace for feedback / clinic inquiry forms

---

## Environment

Copy `.env.example` to `.env.local` and fill in the values that apply.

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | Supabase publishable (formerly anon) key |
| `NEXT_PUBLIC_POSTHOG_KEY` | Optional | PostHog project key. Omit to disable analytics locally. |
| `NEXT_PUBLIC_POSTHOG_HOST` | Optional | PostHog host (e.g. `https://us.i.posthog.com`). Required if key is set. |
| `NEXT_PUBLIC_TALLY_FORM_URL` | Optional | Feedback Tally form URL surfaced in the app header. |
| `NEXT_PUBLIC_TALLY_CLINIC_FORM_ID` | Optional | Tally form ID embedded on `/clinics`. Without it the page shows a mailto fallback. |
| `DEV_LOGIN_ENABLED` | Dev only | Set to `true` to enable `/dev/login`. Never set on Vercel. |
| `DEV_TEST_EMAIL` | Dev only | Email for `/dev/login` password sign-in. |
| `DEV_TEST_PASSWORD` | Dev only | Password for `/dev/login` password sign-in. |

Supabase URL + publishable key live in Supabase dashboard → Project Settings → API Keys.

---

## Supabase email OTP auth

Configure in Supabase → Authentication:

- Email template: include `{{ .Token }}` for sign-in codes
- Site URL: `http://localhost:3000`
- Production Site URL: your Vercel domain
- (Production) Configure an SMTP provider for OTP deliverability (Resend is fine here — it's a Supabase config, not an npm dependency)

---

## Security headers

`next.config.ts` ships strict CSP and framing/MIME headers on every response. CSP currently allowlists Supabase, Vercel, and PostHog origins. **Any new third-party iframe, script, or fetch target must be added there or it will be blocked at runtime.**

---

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # engine + utils vitest
npm run lint
npm run build
```

---

## Dev-only login shortcut

`/dev/login` accepts a GET request, signs in via Supabase password auth using `DEV_TEST_EMAIL` / `DEV_TEST_PASSWORD`, and redirects to `/`. Returns 404 unless both `NODE_ENV !== "production"` and `DEV_LOGIN_ENABLED=true`. Keep those env vars in `.env.local` only — never on Vercel.

---

## Key docs

| Doc | Purpose |
|-----|---------|
| `docs/V1-ARCHIVE.md` | What v1 shipped, scoring, and disclaimers |
| `docs/Bloodwork_Source_of_Truth.md` | Marker optima and evidence (never guess) |
| `docs/DESIGN.md` | Visual tokens and component specs |
| `docs/SCHEMA.md` | markers.json / panels.json contracts |
| `docs/DEFERRED.md` | Optional follow-ups and manual QA |
| `DECISIONS.md` | Permanent product and tech decisions |
| `PROGRESS.md` | Current status and open items |
