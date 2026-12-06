# Project memory

## Product intent & audience

- "Receivables Recovery Platform" — finance SaaS for managing receivables, collections, and overdue accounts; AI-assisted recovery planned.
- Audience: finance/AR professionals. Auth is now implemented (Phase 2.4) via Supabase; still no payment gateway.
- Pages other than Dashboard remain consistent placeholders (AI Assistant & Reports marked "coming soon").

## Brand personality & voice

- Professional, trustworthy, modern financial SaaS tone; clean, approachable code.

## Visual design & UX direction

- Clean modern financial SaaS aesthetic: Inter font, teal/green primary, subtle hover states, smooth transitions, color-coded status/risk badges.
- Collapsible sidebar: icon-only collapse on desktop, slide-in drawer on mobile; eight nav sections.
- Dashboard: 4 KPI cards (Total Receivables, Overdue Amount, Amount Collected, Collection Rate) above recent invoices and overdue accounts tables.
- Auth pages follow the same style: professional split layout — brand panel left, form right.
- Responsive desktop/mobile; Lucide icons for nav/logo.

## Decisions, constraints & rationale

- Stack: Vite + React 18 + TypeScript + Tailwind + React Router 7 + lucide-react + Supabase JS v2 (`@/lib/supabase.ts` using `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY`; anon-key env name also accepted).
- Auth architecture: AuthProvider with persistent session, `onAuthStateChange`, profile + business loading; `useAuth` hook in its own context file (separate file to satisfy lint rule — import hook directly, not via re-export).
- Routes: `/login` (sign-in + registration mode toggle) collects full name, business name, email, password; signup metadata carries `full_name`/`business_name`. ProtectedRoute wraps dashboard routes with redirect-back-after-login.
- Frontend never inserts into `businesses`/`profiles` — DB trigger `on_auth_user_created_receivables` creates them; frontend must not duplicate this.
- Topbar shows authenticated user's name, initials, business name, and Sign out (replaced hardcoded Sarah Chen).
- Error handling: loading, invalid credentials, network, rate limits, missing profile; email-confirmation flow shows "check your email" instead of navigating.
- Strict TypeScript; `.env.example` created; typecheck/lint/build pass with zero warnings.

## Open questions & assumptions

- Supabase tables (`businesses`, `profiles`, `customers`, `invoices`, `payments`, `follow_ups`) and the trigger were not visible in the project's live database at implementation time — schema/trigger may need to be applied; auth works but profile/business lookup finds nothing until then.
- Once schema is live: wire dashboard tables to real Supabase data (replacing dummy data).
- AI Recovery Assistant and Reports scope still undecided.
- Roles/permissions beyond owner profile not yet discussed.