# NACH Tech Solutions — PRD

## Problem Statement
Ultra-premium, highly interactive single-page website for NACH Tech Solutions (founder Naga Sarath Chandra). NACH = Now Apps Can Help. Agency offering AI Voice Agents, Premium Websites, Automation, Startup MVP support, Growth, Branding, Tech Partnership. Must feel like "Apple luxury minimalism × Ferrari motion × Tesla UI × dark glassmorphism command center."

## Architecture
- **Frontend:** React 19 + Tailwind + shadcn/ui + framer-motion + lucide-react
- **Backend:** FastAPI + MongoDB (motor)
- **AI chatbot:** Claude Sonnet 4.5 via Emergent Universal LLM Key (emergentintegrations)
- Dark theme, emerald #00D18F + electric blue #00BFFF accents, Satoshi/Clash Display typography

## User Personas
- Local business owners (clinics, salons, restaurants, shops) seeking modernization
- Startup founders needing MVP launch + premium site
- Agencies / creators wanting AI receptionists & automation

## Core Requirements (Static)
- Cinematic dark hero with rotating words + floating glassmorphism dashboard cards
- 8-card services bento grid with mouse-reactive radial lighting
- Live AI Demo mockup (phone + waveform + transcript)
- Animated stat counters + testimonial marquee
- Pricing (3 tiers, Growth highlighted)
- Lead capture form → MongoDB persistence
- Floating AI orb (bottom-right) with live Claude Sonnet 4.5 chat
- Sticky glass navbar + smooth scroll nav
- Magnetic buttons, cursor light trail, grain overlay, pulse animations
- Mobile responsive with hamburger menu

## What's Been Implemented (2026-02-27)
- Full single-page site (12 sections + Navbar + FloatingOrb + CursorTrail)
- Backend endpoints: `GET /api/`, `POST/GET /api/leads`, `POST /api/chat`, `GET /api/chat/{id}/history`
- NACH AI chatbot system prompt + persistent message storage in `chat_messages` collection
- Custom geometric N+H monogram logo SVG with emerald→blue gradient
- All interactive elements have `data-testid` attributes
- SEO meta tags, title, OG tags

## Configuration
- `EMERGENT_LLM_KEY` added to `/app/backend/.env`
- `framer-motion` added to package.json
- Tailwind config unchanged (uses CSS vars from index.css)

## Contact / Brand Details (2026-02-27 update)
- LinkedIn: https://www.linkedin.com/in/naga-1998c76/
- WhatsApp: +44 7741 439003 (wa.me/447741439003)
- Portfolio: https://tech-by-nasa.github.io/portfolio/
- (Email and Instagram removed per user request)

## Pricing (2026-02-27 update)
- Starter: ₹3K/mo
- Growth: ₹9K one-time + ₹4.9K/mo (highlighted)
- Empire: Custom

## Testing Status
- Iteration 1: 100% backend, 100% frontend (5/5 pytest; all major UI flows verified by testing agent)
- Known minor: orb hit-area tight in automation tools — no real-user impact

## Backlog (P1/P2)
- P1: Plug in a real ElevenLabs/Vapi voice agent for the "Call Demo" button
- P1: Email notification on new lead (Resend/SendGrid)
- P2: Admin dashboard to view leads + chat sessions
- P2: Replace founder silhouette with real photo once provided
- P2: WhatsApp Business API integration for auto-replies
- P2: Case study / results detail pages
