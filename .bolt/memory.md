# Project memory

## Product intent & audience

- Hosting service website (brand: **ZyperHost**) aimed at potential hosting customers
- Site section order: features → pricing → self-hosted services → testimonials → support
- Testimonials showcase verified hosting clients to build trust
- Live system status accessed via Uptime Kuma (redirect to status page)
- Configuration summary feature (modal) with export/share actions for customers
- Pricing section has three tabs: "Hosting Web", "Servidores Gaming", "Servicios Presenciales" (on-site technician services)
- Self-hosted section ("Autoalojamiento — Tus servicios, en tus servidores"): grid of app cards with per-app install pricing; targets customers wanting apps installed on their own servers

## Brand personality & voice

- Professional, trustworthy hosting brand
- Spanish-language UI/content (assistant works in Spanish)

## Visual design & UX direction

- Dark theme with blue accents throughout the site
- Testimonial cards: gradient initials avatars, yellow star ratings, decorative quote marks, hover effects
- Verified-client badge uses blue icon styling
- Status route (`/#/status`) shows only a brief "Redirigiendo al estado del sistema…" message with loading spinner plus a backup link; no iframe, no top bar
- Navbar has green "Estado del sistema" status button; footer "Soporte" column links to "Estado del servicio"
- Configuration modal groups share/export actions together; email flow uses inline email input with validation and Enter-to-submit
- Presencial pricing tab: billing toggle hidden; "€/servicio" / "€/proyecto" labels; CTAs route to support section
- Self-hosted app cards are clickable and open a detail modal: install price, estimated install time (e.g., Nextcloud "3 - 4 horas", Pi-hole "1 hora"), prerequisites (RAM, storage, ports, domain) and technical features; modal closes via X, backdrop click, or Escape; includes its own "Contratar instalación" button that shows "Solicitud enviada" confirmation and closes the modal
- Lucide React icons; Tailwind CSS

## Decisions, constraints & rationale

- Tech stack: Vite + React, Tailwind CSS, Lucide React, Supabase; path alias `@/` → `src/`
- Testimonials stored in Supabase DB (6 seeded reviews)
- Status page: immediate redirect to Uptime Kuma status page at `/#/status` (navbar + footer links); Uptime Kuma monitors 15 services in group "Servicios"
- "Enviar por email" uses a mail-client flow (no email service/API configured); validated input
- Presencial plans skip the config modal (`handlePlanClick`)
- Self-hosted install catalog with prices set in one pass (Nextcloud 199 €, OnlyOffice 149 €, Vaultwarden 99 €, Matrix 129 €, Immich 89 €, Pi-hole 79 €, Uptime Kuma 69 €, n8n 119 €, managed database 139 €, plus others); maintenance plan 29 €/mes; multi-app combo via custom-quote link
- Each app card carries its own prerequisites, technical features, and estimated install time data feeding the detail modal
- On cards, the "Contratar instalación" button is separate from the card's general click handler so the button does not trigger the modal
- Typecheck and build pass

## Open questions & assumptions

- Supabase client setup/table schemas not yet documented
- Whether testimonial submission flow is needed or only admin-managed DB entries
- Whether additional routes/pages beyond home and status are planned
- Whether server-side email sending is wanted instead of the mail-client approach
- Whether status monitoring should eventually be surfaced natively (Uptime Kuma API) instead of redirecting
- Self-hosted install prices, install-time estimates, and 29 €/mes maintenance plan are provisional placeholders
- Whether self-hosted installs should flow through the config modal, a quote/booking flow, or support contact (currently direct "Contratar instalación" buttons and modal CTA; exact downstream behavior TBD)
- Presencial service CTA flow (vs. real quotes/booking) still undecided