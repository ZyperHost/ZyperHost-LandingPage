# Project memory

## Product intent & audience

- Hosting service website (brand: **ZyperHost**) aimed at potential hosting customers
- Site section order: features → pricing → self-hosted services → testimonials → support (self-hosted section inserted right after pricing)
- Testimonials showcase verified hosting clients to build trust
- Live system status accessed via Uptime Kuma (redirect to status page)
- Configuration summary feature (modal) with export/share actions for customers
- Pricing section has three tabs: "Hosting Web", "Servidores Gaming", "Servicios Presenciales" (on-site technician services)
- New "Instalación de servicios autoalojados" section: per-application installation pricing (e.g., private Nextcloud cloud), targeting customers who want apps installed on their own servers

## Brand personality & voice

- Professional, trustworthy hosting brand
- Spanish-language UI/content (assistant works in Spanish)

## Visual design & UX direction

- Dark theme with blue accents throughout the site
- Testimonial cards: gradient initials avatars, yellow star ratings, decorative quote marks, hover effects
- Verified-client badge uses blue icon styling
- Status route (`/#/status`) shows only a brief "Redirigiendo al estado del sistema…" message with loading spinner plus a backup link (for blocked redirects); no iframe, no top bar
- Navbar has green "Estado del sistema" status button; footer "Soporte" column links to "Estado del servicio"
- Configuration modal groups share/export actions together; email flow uses inline email input with validation and Enter-to-submit
- Presencial pricing tab: billing toggle hidden; "€/servicio" / "€/proyecto" labels; CTAs route to support section
- Self-hosted section ("Autoalojamiento — Tus servicios, en tus servidores"): grid of 12 app cards each with price and "Contratar instalación" button; Nextcloud highlighted as most requested; a "todo incluido" block (certified technician, SSL, backups, training) and a 29 €/month maintenance banner below; link for combined-quote requests with multi-app discount
- Lucide React icons; Tailwind CSS

## Decisions, constraints & rationale

- Tech stack: Vite + React, Tailwind CSS, Lucide React, Supabase; path alias `@/` → `src/`
- Testimonials stored in Supabase DB (6 seeded reviews); query uses `error` property
- Status page: immediate redirect to Uptime Kuma status page URL, routed at `/#/status` (navbar + footer links); Uptime Kuma monitors 15 services in group "Servicios"
- "Enviar por email" uses a mail-client flow (no email service/API configured); validated input
- Presencial plans skip the config modal (`handlePlanClick`)
- Self-hosted install catalog and prices (set in one pass): Nextcloud 199 €, OnlyOffice 149 €, Vaultwarden 99 €, Matrix 129 €, Immich 89 €, Pi-hole 79 €, Uptime Kuma 69 €, n8n 119 €, managed database 139 €, plus others; maintenance plan 29 €/mes; multi-app combo handled via custom quote link
- Typecheck and build pass

## Open questions & assumptions

- Supabase client setup/table schemas not yet documented
- Whether testimonial submission flow is needed or only admin-managed DB entries
- Whether additional routes/pages beyond home and status are planned
- Whether server-side email sending is wanted instead of the mail-client approach
- Whether the old iframe-embedding status variant should be fully removed or kept as fallback
- Whether status monitoring should eventually be surfaced natively (Uptime Kuma API) instead of redirecting
- Self-hosted install prices and 29 €/mes maintenance plan are provisional placeholders
- Whether self-hosted installs should flow through the config modal, a quote/booking flow, or support contact (currently "Contratar instalación" buttons; exact behavior TBD)
- Presencial service CTA flow (vs. real quotes/booking) still undecided