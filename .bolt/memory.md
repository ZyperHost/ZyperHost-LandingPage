# Project memory

## Product intent & audience

- Hosting service website (brand: **ZyperHost**) aimed at potential hosting customers
- Site section order: features → pricing → self-hosted services → testimonials → **ZyperAI (talk to our AI)** → support
- Testimonials showcase verified hosting clients to build trust
- Live system status accessed via Uptime Kuma (redirect to status page)
- Configuration summary feature (modal) with export/share actions for customers
- Pricing section has three tabs: "Hosting Web", "Servidores Gaming", "Servicios Presenciales" (on-site technician services)
- Self-hosted section ("Autoalojamiento — Tus servicios, en tus servidores"): grid of app cards with per-app install pricing
- **ZyperAI section**: assistant with green "en línea" indicator, highlights instant 24/7 responses, plan-choice help, and initial technical diagnostics; button "Hablar con la IA ahora" opens `https://ai.zyperhost.com` in a new tab
- **Customer accounts (new)**: registration ("Crea tu cuenta": name, email, password min 6 chars, no email confirmation) and login ("Inicia sesión") via Supabase Auth; login redirects back to home since no client dashboard exists yet

## Brand personality & voice

- Professional, trustworthy hosting brand
- Spanish-language UI/content (assistant works in Spanish; auth error messages also in Spanish)

## Visual design & UX direction

- Dark theme with blue accents throughout the site
- Testimonial cards: gradient initials avatars, yellow star ratings, decorative quote marks, hover effects
- Verified-client badge uses blue icon styling
- Status route (`/#/status`) shows only a brief "Redirigiendo al estado del sistema…" message with loading spinner plus a backup link; no iframe, no top bar
- Navbar has green "Estado del sistema" status button; footer "Soporte" column links to "Estado del servicio"
- Configuration modal groups share/export actions together; email flow uses inline email input with validation and Enter-to-submit
- Presencial pricing tab: billing toggle hidden; "€/servicio" / "€/proyecto" labels; CTAs route to support section
- Self-hosted app cards are clickable and open a detail modal: install price, estimated install time, prerequisites (RAM, storage, ports, domain), technical features; closes via X, backdrop, or Escape; modal's own "Contratar instalación" button shows "Solicitud enviada" confirmation and closes the modal
- Auth pages match site aesthetic (dark theme, ZyperHost logo) with clear inline error states
- Lucide React icons; Tailwind CSS

## Decisions, constraints & rationale

- Tech stack: Vite + React, Tailwind CSS, Lucide React, Supabase; path alias `@/` → `src/`
- Testimonials stored in Supabase DB (6 seeded reviews)
- **Auth**: Supabase Auth; login/register pages wired into React Router and reachable from navbar + mobile menu — navbar buttons "Iniciar sesión" / "Crear cuenta" replaced the old "Empezar" button
- Auth credentials handled via secure storage (never hardcode secrets); registration creates the session directly, no email confirmation step
- Status page: immediate redirect to Uptime Kuma status page at `/#/status` (navbar + footer links); Uptime Kuma monitors 15 services in group "Servicios"
- "Enviar por email" uses a mail-client flow (no email service/API configured); validated input
- Presencial plans skip the config modal (`handlePlanClick`)
- Self-hosted install catalog with per-app prices (Nextcloud 199 €, OnlyOffice 149 €, Vaultwarden 99 €, Matrix 129 €, Immich 89 €, Pi-hole 79 €, Uptime Kuma 69 €, n8n 119 €, managed database 139 €, plus others); maintenance plan 29 €/mes; multi-app combos via custom-quote link
- Each app card feeds its own data into the detail modal; on cards, "Contratar instalación" button is separate from the card's general click handler so it doesn't open the modal
- AI assistant link opens in a new tab to keep the main site open
- Typecheck and build pass

## Open questions & assumptions

- **No client dashboard yet**: post-login users land on home; a private area (services, invoices) is the suggested next step — awaiting direction
- Supabase client setup/table schemas not yet documented
- Whether testimonial submission flow is needed or only admin-managed DB entries
- Whether additional routes/pages beyond home, status, and auth are planned
- Whether server-side email sending is wanted instead of the mail-client approach
- Whether status monitoring should eventually be surfaced natively (Uptime Kuma API) instead of redirecting
- Self-hosted install prices, install-time estimates, and 29 €/mes maintenance plan are provisional placeholders
- Whether self-hosted installs should flow through the config modal, a quote/booking flow, or support contact (currently direct CTAs; downstream behavior TBD)
- Presencial service CTA flow (vs. real quotes/booking) still undecided