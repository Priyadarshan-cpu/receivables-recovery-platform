# Project memory

## Product intent & audience

- "Receivables Recovery Platform" — finance SaaS for managing receivables, collections, and overdue accounts; AI-assisted recovery planned.
- Audience: finance/AR professionals. Auth implemented via Supabase; no payment gateway.
- Pages other than Dashboard remain consistent placeholders (AI Assistant & Reports marked "coming soon").

## Brand personality & voice

- Professional, trustworthy, modern financial SaaS tone; clean, approachable code.

## Visual design & UX direction

- Clean modern financial SaaS aesthetic: Inter font, teal/green primary, subtle hover states, smooth transitions, color-coded status/risk badges.
- Collapsible sidebar: icon-only collapse on desktop, slide-in drawer on mobile; eight nav sections.
- Dashboard: 4 KPI cards (Total Receivables, Overdue Amount, Amount Collected, Collection Rate) above recent invoices and overdue accounts tables.
- Auth pages: professional split layout — brand panel left, form right.
- Responsive desktop/mobile; Lucide icons for nav/logo.

## Decisions, constraints & rationale

- Stack: Vite + React 18 + TypeScript + Tailwind + React Router 7 + lucide-react + Supabase JS v2.
- Supabase connection repointed to the user's original **external** project (ref `xqrdvscdtriluicfhwcr`) after accidental connection to the Bolt-native database. Client reads exactly `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY`; no fallback to the old Bolt-native key name; no hardcoded credentials anywhere in source; no service-role keys in frontend.
- `.env` had gone missing (sandbox reset) and was recreated; `.env.example` already matched. Local `.env` may vanish on sandbox resets — check it if env vars appear unloaded.
- User directive: preserve all existing app functionality (dashboard design, auth pages, AuthProvider/session, protected routes, logout, error handling, components); do not rebuild. Only change the DB connection; keep Bolt Cloud hosting intact.
- User directive: do not create duplicate tables, migrations, triggers, users, or business records; do not disable/weaken RLS; report missing DB objects rather than creating them.
- Auth architecture: AuthProvider with persistent session, `onAuthStateChange`, profile + business loading; `useAuth` hook lives in its own context file (lint rule — import hook directly, not via re-export).
- Routes: `/login` (sign-in + registration toggle) collects full name, business name, email, password; signup metadata carries `full_name`/`business_name`. ProtectedRoute wraps dashboard routes with redirect-back-after-login.
- Frontend never inserts into `businesses`/`profiles` — DB trigger `on_auth_user_created_receivables` handles creation.
- Topbar shows authenticated user's name, initials, business name, Sign out.
- Strict TypeScript; typecheck/lint/build pass with zero warnings.

## Open questions & assumptions

- All six tables (`businesses`, `profiles`, `customers`, `invoices`, `payments`, `follow_ups`) verified to exist on the external project (anon access returns permission-denied, not "not found" — RLS working). But `GRANT`s for the `authenticated` role are unverified: if pages come up empty after login, missing grants are the likely cause.
- `on_auth_user_created_receivables` trigger existence on the external project unverified — if new signups don't auto-create business/profile records, the trigger is likely missing.
- Once authenticated data access is confirmed, wire dashboard tables to real Supabase data (replacing dummy data).
- AI Recovery Assistant and Reports scope still undecided.
- Roles/permissions beyond owner profile not yet discussed.