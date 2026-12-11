# Portfolio Build Plan — Carl Andre Interino

**Target:** `https://cacinterino.github.io/` (live, deploying via GitHub Actions)  
**Repo:** `cacinterino/cacinterino.github.io`  
**Stack:** Astro + React + Tailwind CSS + Framer Motion  
**Theme:** Light, warm, approachable (NOT dark) — inspired by your "Booked." design system  
**Goal:** Ship a complex, animated portfolio that showcases full-stack skills through the Appointment Booking project as the centerpiece case study

---

## 1. Your CV Content (Integrated)

### Header
- **Name:** Carl Andre Interino
- **Location:** Quezon City, Philippines
- **Phone:** +63 956 875 9640
- **Email:** interino.cac@gmail.com
- **LinkedIn:** www.linkedin.com/in/carl-andre-interino-b1428b2aa
- **Title:** Full Stack Developer | Laravel, Next.js, TypeScript

### Summary
Full stack developer with 1 year of professional experience building internal systems and REST APIs with Laravel, Next.js, and TypeScript. Led development of a real-time Resource Management System and inventory apps replacing paper-based entry for 50 daily users. Magna cum laude Computer Science graduate.

### Work Experience

**Software Developer — Dotty Solutions Inc.**  
*Nov 2025 – Present | Quezon City, Philippines*
- Led development of a real-time Resource Management System with Next.js, TypeScript, and Firebase, backed by JWT-authenticated REST APIs, syncing staff status instantly across internal teams.
- Built n8n workflows that post real-time staff status (working, idle, in a meeting, on a break) from the Resource Management System to Slack, plus an in-Slack AI chatbot for staff questions.
- Led development of Inventory Management Web Apps with Laravel, Tailwind CSS, and Alpine.js, replacing paper-based entry for 50 staff who use it daily and connected it to a WordPress Online Store through webhooks.
- Containerized application services with Docker and configured Nginx reverse proxies, making deployments consistent and repeatable across environments.

**Software Developer Intern — Dotty Solutions Inc.**  
*Oct 2025 – Nov 2025 | Quezon City, Philippines*
- Maintained responsive React interfaces and built Express.js / Node.js backend routes for a Project Management System.
- Set up CI/CD workflow tests with GitHub Actions and tested APIs with Postman.

### Education
**BS Computer Science, Magna Cum Laude — AMA University**  
*2022 – 2026 | Quezon City, Philippines*
- Quezon City Government Scholar (2022 – 2026)
- Auditor, AMA Student Council (2023 – 2024)

### Key Skills
- **Frontend:** TypeScript, JavaScript, React, Next.js, Tailwind CSS, HTML5, CSS3
- **Backend & Databases:** Laravel, PHP, Node.js, Express.js, REST APIs, JWT authentication, MySQL, MongoDB, Firebase
- **DevOps & Tools:** Docker, Nginx, GitHub Actions, CI/CD, Git, Bitbucket, Postman, n8n
- **AI-Assisted Development:** Claude Code, GitHub Copilot, Cursor

---

## 2. Centerpiece Case Study: "Booked." Appointment Booking

**From your actual project at:** `C:\Users\Carl\OneDrive\Desktop\Projects\Appointment booking`

### Product
Appointment booking platform for Philippine service businesses (clinics, salons, barbershops, spas). Replaces phone calls, walk-ins, and manual diaries with online booking and availability checking.

### Stack (Implemented)
- React 18 + TypeScript + Vite + Tailwind CSS v4
- ASP.NET Core 9 Web API, Clean Architecture, CQRS via MediatR
- PostgreSQL 16 (EF Core 9)
- ASP.NET Core Identity + JWT authentication
- Docker Compose

### Deferred / Planned (Not Yet Built)
- PayMongo (GCash/Maya deposits)
- SignalR (real-time updates)
- Public booking wizard
- Customer dashboard
- Staff calendar
- Admin staff/schedules screens
- CI/CD deploy pipeline
- Playwright E2E tests

### Key Features (for portfolio showcase)
- **Conflict-free booking:** Postgres exclusion constraint — exactly one winner per slot, clean 409 for the loser
- **Asia/Manila timezone:** All timestamps stored UTC, converted at API boundary
- **Guest + authenticated booking:** Access codes for guest bookings
- **Docker + Nginx:** Containerized services with reverse proxy for consistent deployments
- **14-phase build roadmap** documented with Trello board tracking

### API Contracts (for technical depth)
- `POST /api/bookings` — Create booking (idempotent with Idempotency-Key)
- `GET /api/bookings/my-bookings` — View bookings (guest via accessCode)
- `POST /api/bookings/{id}/cancel` — Cancel booking
- `POST /api/bookings/{id}/reschedule` — Reschedule
- `GET /api/bookings/calendar` — Calendar events for staff/admin
- `PUT /api/bookings/{id}/status` — Status transitions (Confirmed → Completed / NoShow / Cancelled)
- `GET /api/public/businesses/{slug}` — Public business discovery
- `GET /api/public/businesses/{slug}/availability` — Real-time slot availability

### Design System (from your `DESIGN.md`)
- **Name:** Booked. (with trailing period, brass-colored period)
- **Colors:** Antique Brass `#B8862B`, Warm Paper `#F5F0E4`, Soft Ivory `#FFFDF8`, Midnight Ink `#14213D`, Sage `#4F7860`, Slate `#5B6270`
- **Typography:** Fraunces (serif display), IBM Plex Sans (body), IBM Plex Mono (labels)
- **Signature:** Ticket cards (rotate-1 at rest, straighten + lift on hover), brass accent ≤10% of screen, hairline borders, flat-by-default surfaces

---

## 3. Screenshot Design Concepts (SS1–SS6)

### SS1 — Letter Swap on Name Hover
- **Concept:** When hovering the name, first and last letter swap (because they're the same letter or stylistic choice)
- **Implementation:** Framer Motion text animation with letter-by-letter split, swap on hover, ease back on leave

### SS2 — About Me with Floating Photo
- **Concept:** Photo on right side with up/down float animation
- **Interaction:** Click bottom of photo → navigate to next slide/page
- **Implementation:** Framer Motion `y` oscillation, onClick route transition with wipe

### SS3 — Page Colors from Photo Dominant Color
- **Concept:** Each page/slide's color scheme derives from the dominant color of its featured photo
- **Implementation:** CSS variables per section, color extraction from images, dynamic theme application

### SS4 — Color Scheme Example
- **Concept:** Visual reference for SS3
- **Implementation:** Documented color palette mapping

### SS5 — Side Nav with Slide Animations
- **Concept:** Side navigation, hover slides items bottom-to-top / top-to-bottom, pictures slide, active/inactive states
- **Implementation:** Fixed side nav, Framer Motion layout animations, active state highlighting, synchronized image carousel

### SS6 — Photo Hover Animation
- **Concept:** Photo animates on hover
- **Implementation:** Framer Motion hover scale/rotate/filter effects

---

## 4. Final Design System

### Theme: Light & Warm (Approachable)

| Token | Value | Use |
|-------|-------|-----|
| `--color-bg` | `#fdfaf6` | Warm cream background |
| `--color-surface` | `#ffffff` | Pure white cards |
| `--color-surface-alt` | `#f5efe7` | Slightly warmer surface |
| `--color-text-primary` | `#3a2e25` | Warm charcoal brown |
| `--color-text-secondary` | `#6b5b52` | Muted warm brown |
| `--color-primary` | `#e07a5f` | Warm terracotta (CTAs, accents) |
| `--color-accent` | `#8a9a5b` | Sage green (secondary) |
| `--color-border` | `#e8dccf` | Soft borders |
| `--color-focus` | `#e07a5f` | Focus rings |

### Typography
- **Headings:** Plus Jakarta Sans (or Fraunces for editorial feel)
- **Body:** Inter (or IBM Plex Sans)
- **Labels/Mono:** JetBrains Mono (or IBM Plex Mono)

### Animations (Framer Motion)
- Page load wipe (terracotta curtain)
- Scroll reveal (fade-in-up)
- Letter swap on name hover (SS1)
- Floating photo (SS2)
- Click photo → next page/slide (SS2)
- Side nav slide animations (SS5)
- Photo hover effects (SS6)
- Section colors from photo dominance (SS3)

---

## 5. Portfolio Sections & Pages

| Page | Route | Content | Animations |
|------|-------|---------|------------|
| Hero | `/` | Name, title, summary, CTA | Letter swap (SS1), fade-in |
| About | `/about` | CV summary, photo (right, floating), stats | Float photo (SS2), click → next |
| Projects | `/projects` | Appointment Booking (centerpiece), other projects | Color from photo (SS3) |
| Skills | `/skills` | CV key skills categorized | Side nav style (SS5) |
| Contact | `/contact` | Email, phone, LinkedIn, form | Photo hover (SS6) |
| Resume | `/resume` | CV PDF download | — |
| 404 | `/404` | Not found | — |

---

## 6. Files to Create / Modify

```
cacinterino.github.io/
├── docs/
│   ├── PORTFOLIO_PLAN.md      (this file)
│   ├── DESIGN_SYSTEM.md       (existing, update with SS concepts)
│   ├── SKILLS_FRAMEWORK.md    (existing, update with CV skills)
│   ├── CONTENT_STRUCTURE.md   (existing, update with CV content)
│   └── DEPLOYMENT_GUIDE.md    (existing)
├── rnd/
│   ├── screenshots/
│   │   ├── ss-1.jpg          (letter swap)
│   │   ├── ss-2.jpg          (about + float photo)
│   │   ├── ss-3.jpg          (color from photo)
│   │   ├── ss-4.jpg          (color example)
│   │   ├── ss-5.jpg          (side nav)
│   │   └── ss-6.jpg          (photo hover)
│   └── inspiration_notes.md
├── src/
│   ├── components/
│   │   ├── nav/
│   │   │   └── SideNav.tsx       (NEW: SS5 side nav)
│   │   ├── sections/
│   │   │   ├── HeroClient.tsx    (UPDATE: letter swap SS1)
│   │   │   ├── AboutClient.tsx   (NEW: float photo SS2)
│   │   │   ├── ProjectsClient.tsx (NEW: case study cards)
│   │   │   └── ContactClient.tsx (NEW: photo hover SS6)
│   │   └── ui/
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── projects.astro
│   │   ├── skills.astro
│   │   ├── contact.astro
│   │   ├── resume.astro
│   │   └── 404.astro
│   └── styles/
│       └── globals.css
├── public/
│   ├── assets/
│   │   ├── carl-interino-cv.pdf
│   │   └── photos/           (NEW: page photos for SS3)
│   └── favicon.svg
├── astro.config.mjs
├── tailwind.config.cjs
├── package.json
└── .github/workflows/deploy.yml
```

---

## 7. Git Branching Strategy

```
main          ← Production (deployed to GitHub Pages at cacinterino.github.io)
develop       ← Integration branch
feature/*     ← Individual features (side-nav, float-photo, letter-swap, etc.)
staging       ← Pre-prod QA
release/*     → Release candidates
```

---

## 8. Milestones (Ship Today)

| Milestone | Task |
|-----------|------|
| M1 | Scaffold Astro + Tailwind + Framer Motion ✅ |
| M2 | Design system tokens (light/warm) ✅ |
| M3 | Build all sections with CV content |
| M4 | Add screenshot-inspired animations (SS1-SS6) |
| M5 | Integrate Appointment Booking as centerpiece case study |
| M6 | Add CV content (work exp, education, skills) |
| M7 | Deploy to GitHub Pages ✅ (cacinterino.github.io) |

---

## 9. Definition of Done

- [ ] Site live at `https://cacinterino.github.io/`
- [ ] All CV sections populated (work exp, education, skills, contact)
- [ ] Appointment Booking featured as centerpiece case study with real technical details
- [ ] SS1: Letter swap animation on name hover
- [ ] SS2: Floating photo on About, click → next page
- [ ] SS3: Page colors derive from photo dominance
- [ ] SS5: Side nav with slide animations + active/inactive states
- [ ] SS6: Photo hover animations
- [ ] Light/warm/approachable theme throughout
- [ ] Mobile responsive
- [ ] GitHub Actions auto-deploy on push to main

---

## 10. Next Steps for You

1. **Confirm screenshots** are in `rnd/screenshots/` (ss-1 through ss-6)
2. **Review this plan** — approve or request changes
3. **Drop page photos** into `public/assets/photos/` for SS3 color derivation
4. **I'll build** the animated components based on this plan
