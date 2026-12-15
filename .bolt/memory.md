# Project memory

## Product intent & audience

- Hosting service website (brand: **ZyperHost**) aimed at potential hosting customers
- Site section order: features → pricing → self-hosted services → testimonials → **ZyperAI** → support
- Live system status via Uptime Kuma redirect; configuration summary modal with export/share
- Pricing tabs: "Hosting Web", "Servidores Gaming", "Servicios Presenciales"
- Self-hosted section ("Autoalojamiento"): app cards with per-app install pricing + detail modals
- ZyperAI assistant section links out to `https://ai.zyperhost.com` in new tab
- Customer auth (Supabase) with login/registration
- **Client dashboard (new)**: logged-in users land directly on a private panel showing their active services and invoices
  - Summary stats: active services, total monthly spend, pending invoices
  - "Mis servicios" cards: name, type (hosting/gaming/self-hosted/presencial), status (activo/aprovisionando/suspendido), price + billing period, next renewal date; empty state invites browsing plans
  - "Facturas" table: number, date, amount, status (pagada/pendiente/vencida); invoice detail view with download-as-text file
  - Dashboard header shows user email; nav to main site + logout
  - No payment/real contracting backend yet — lists empty until seeded server-side

## Brand personality & voice

- Professional, trustworthy hosting brand; Spanish-language UI/content (auth errors, dashboard labels in Spanish)

## Visual design & UX direction

- Dark theme with blue accents; Lucide React icons; Tailwind CSS
- Testimonial cards: gradient initials avatars, yellow stars, quote marks, hover effects
- Status route (`/#/status`): minimal redirect message with spinner + backup link
- Config modal groups share/export; inline email validation with Enter-to-submit
- Self-hosted detail modals close via X, backdrop, Escape; card CTA separated from card click handler
- Auth pages match site aesthetic with inline error states
- Dashboard: card-based services grid, tabular invoices, stat cards at top, status shown as colored badges

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, Lucide, Supabase; `@/` path alias; typecheck and build pass
- Testimonials in Supabase DB (6 seeded)
- Auth: Supabase Auth, no email confirmation; credentials via secure storage only (never hardcode secrets)
- **Dashboard DB**: `services` and `invoices` tables with row-level security so each user only sees their own rows; services types map to the three pricing tabs + self-hosted installs
- Auth flow now redirects to the dashboard instead of home
- Status = Uptime Kuma redirect (15 services, group "Servicios"); "Enviar por email" uses mail-client flow, no email API
- Presencial plans skip config modal; CTAs route to support section
- Self-hosted catalog prices provisional (Nextcloud 199 € … maintenance 29 €/mes); combos via custom-quote link

## Open questions & assumptions

- No payment/contracting system: services/invoices must be created by the team server-side; real provisioning flow TBD
- Supabase table schemas now exist for services/invoices but not yet documented beyond this
- Whether invoice download should become PDF instead of text
- Whether testimonial submission flow is needed (vs. admin-managed DB)
- Whether server-side email sending should replace the mail-client approach
- Whether status should be surfaced natively via Uptime Kuma API instead of redirect
- Self-hosted prices/install times and 29 €/mes maintenance plan are placeholders
- Downstream flow for self-hosted installs and presencial services (modal vs. quote vs. booking) still undecided