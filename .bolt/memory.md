# Project memory

## Product intent & audience

- "Receivables Recovery Platform" — a business finance SaaS for managing receivables, collections, overdue accounts, and (future) AI-assisted recovery.
- Audience: finance/AR professionals at businesses. Currently frontend-only; no DB, auth, AI API, or payment gateway (explicit user restrictions).
- Built with realistic dummy data; pages other than Dashboard are consistent placeholders (AI Assistant & Reports marked "coming soon").

## Brand personality & voice

- Professional, trustworthy, modern financial SaaS tone; clean and approachable for beginner-readable code.

## Visual design & UX direction

- Clean modern financial SaaS aesthetic: Inter font, teal/green primary color, subtle hover states, smooth transitions.
- Color-coded status/risk badges in tables.
- Collapsible sidebar: icon-only on desktop collapse, slide-in drawer with toggle on mobile; eight nav sections.
- Dashboard layout: 4 KPI cards (Total Receivables, Overdue Amount, Amount Collected, Collection Rate) above recent invoices table and overdue accounts table.
- Responsive for desktop and mobile; Lucide icons used for nav/logo.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + lucide-react; React Router for working navigation.
- Reusable components, modular folder structure, `@/` alias imports; code kept simple/beginner-friendly.
- Deliberately deferred: database, authentication, AI integration, payment gateways — no extra packages beyond Router.
- Production build verified passing.

## Open questions & assumptions

- Real data source/API shape for tables not yet defined; next logical step is wiring tables to real data.
- AI Recovery Assistant and Reports are placeholders — scope for their real behavior is undecided.
- Auth approach and roles not yet discussed.