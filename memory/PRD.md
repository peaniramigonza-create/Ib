# IB Uniformes — PRD

## Original Problem Statement
Marketing landing page in Spanish for "IB Uniformes", a B2B uniform manufacturer with two product lines (Línea Médica + Seguridad Industrial) and custom embroidery service. Includes header w/ nav + CTA "Cotizar Ahora", hero carousel (medical/industrial), category blocks, customization showcase, social proof logos, quote request form (with date picker, redirects to WhatsApp prefilled + saves to DB), footer with Facebook/Instagram, floating WhatsApp button, basic admin panel to view submissions.

## User Choices
- Full-stack: React + FastAPI + MongoDB
- Form: posts to backend AND redirects user to wa.me with prefilled message
- Images: placeholder/AI-generated assets (user will upload final images later)
- Admin panel with basic JWT login

## Architecture
- **Frontend**: React Router (`/`, `/admin/login`, `/admin`), Tailwind, shadcn/ui, framer-motion-friendly transitions, react-fast-marquee, date-fns + es locale.
- **Backend**: FastAPI under `/api`, JWT auth (httpOnly cookie + Bearer fallback), bcrypt, MongoDB (motor) with idempotent admin seeding, CORS allow_credentials w/ explicit origin.
- **Theme**: Navy (#0A192F) + Gold (#D4AF37) + Medical green / Industrial orange accents. Outfit (display) + Manrope (body) Google Fonts.

## Implemented (Feb 2026)
- Public landing page: Header, Hero auto-carousel (5.5s), 2 category cards (Médica / Industrial), Customization section ("Tu logo aquí"), Trust logos marquee, Quote form (Nombre, WhatsApp, Tipo, Cantidad, Logo Sí/No, Fecha date picker, Notas), Footer (FB/IG), floating WhatsApp button.
- Quote form posts to `POST /api/quotes` then opens `wa.me/<number>?text=...` with prefilled message in new tab; success state shown.
- Admin: `/admin/login` (JWT), `/admin` (protected) with quotes table, status dropdown (nuevo/contactado/cerrado), stats tiles, refresh, logout.
- 16 backend pytest cases passing; frontend e2e validated.

## Test Credentials
See `/app/memory/test_credentials.md` — admin@ibuniformes.com / admin123

## Backlog (P0 → P2)
- **P0**: Replace placeholder WhatsApp number `50212345678` with real number (in `/app/frontend/src/lib/site.js`).
- **P0**: Replace `MEDIA` URLs with the user's real product photography + brand logo when available.
- **P1**: Optional shadcn `Select` for status dropdown (visual consistency).
- **P1**: Email/SMS notification on new quote (Resend / Twilio).
- **P1**: Search + filter + CSV export of quotes in admin.
- **P2**: Brute-force lockout on `/api/auth/login` (5 attempts / 15 min).
- **P2**: Multi-language toggle (ES/EN), SEO metadata + Open Graph, Lighthouse pass.
- **P2**: WhatsApp Business API direct integration (instead of `wa.me`) to log message thread.

## Next Tasks
1. Receive real images + WhatsApp number + social links from user, plug them in.
2. (Optional) Add notification email on new quote.
