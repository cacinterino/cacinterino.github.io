# Skills Framework — Carl Interino Portfolio

This document defines the skills taxonomy for the portfolio, including "taste skills" (design/UI/UX sensibilities) and project examples we can showcase (e.g., appointment booking system).

---

## 1. Core Technical Skills

### Frontend
- **React** — Component architecture, hooks, state management
- **Astro** — Static site generation, islands architecture, performance
- **TypeScript** — Type-safe JavaScript, interfaces, generics
- **Tailwind CSS** — Utility-first styling, responsive design, design tokens
- **Framer Motion** — Animations, transitions, gesture handling, scroll reveals
- **HTML5 / CSS3** — Semantic markup, custom properties, grid/flexbox

### Backend & Data
- **Node.js** — Server-side JavaScript, APIs
- **Python** — Scripting, automation, data processing
- **PostgreSQL / MongoDB** — Relational and document databases
- **Firebase** — Auth, realtime DB, hosting
- **REST / GraphQL** — API design and consumption

### Tools & DevOps
- **Git / GitHub** — Version control, PRs, branching strategy
- **GitHub Actions** — CI/CD, automated deployment
- **Vercel / Netlify** — Alternative deployment platforms
- **Figma** — UI design, prototyping, design handoff
- **Docker** — Containerization (optional, bonus)

---

## 2. Taste Skills (Design & Product Sensibility)

These are the "softer" skills that show you have good taste and product intuition — not just code.

| Skill | What It Means | How We Show It |
|-------|--------------|----------------|
| **Visual Design** | Color harmony, typography, spacing, visual hierarchy | Light/warm theme, clean grid, intentional whitespace |
| **Motion Design** | Purposeful animation, easing, timing | Framer Motion page transitions, hover states, scroll reveals |
| **Accessibility** | ARIA labels, keyboard navigation, color contrast | Skip links, focus states, semantic HTML, WCAG AA contrast |
| **Performance** | Fast load times, optimized images, minimal JS | Astro static output, lazy-loaded components, small bundle |
| **Product Thinking** | Solving real user problems, clear CTAs | Appointment booking example, clear contact flow, resume CTA |
| **Responsive Design** | Mobile-first, fluid layouts, breakpoint strategy | Tailwind breakpoints, flex/grid, touch-friendly targets |

---

## 3. Project Examples to Showcase

### Example A: Appointment Booking System (Recommended)

**Concept:** A modern appointment booking platform for service providers (doctors, consultants, salons, etc.)

| Feature | Skill Demonstrated |
|---------|-------------------|
| Real-time availability calendar | React state, date handling, UI synchronization |
| Service provider selection | Filtering, dynamic lists, accessibility |
| Booking form with validation | Form handling, validation, error states |
| Confirmation & email notifications | API integration, async UX, loading states |
| Admin dashboard for providers | Data tables, role-based views, charts |
| Mobile-responsive booking flow | Touch targets, mobile-first layout, PWA considerations |

**Stack for this project:** React + Tailwind + Framer Motion + Node.js + PostgreSQL

**Portfolio card copy:**
> "Appointment Booking Platform — A full-stack scheduling system that lets users book appointments with service providers in real-time. Built with React, Tailwind, and Node.js. Features include calendar integration, automated confirmations, and a provider dashboard."

---

### Example B: E-Commerce Storefront

| Feature | Skill Demonstrated |
|---------|-------------------|
| Product catalog with filtering | Data fetching, filtering/sorting, UI performance |
| Shopping cart | Local state, persistence, UX micro-interactions |
| Stripe checkout | Payment integration, security, success/error flows |
| Admin inventory management | CRUD operations, image uploads, role-based access |

---

### Example C: Personal Finance Tracker

| Feature | Skill Demonstrated |
|---------|-------------------|
| Expense categorization | Data visualization, charts, form handling |
| Monthly reports | Data aggregation, date ranges, export (PDF/CSV) |
| Budget alerts | Notifications, threshold logic, real-time updates |

---

## 4. How We Map Skills to Portfolio Sections

| Portfolio Section | Skills Highlighted | Project Examples |
|-------------------|-------------------|------------------|
| **Hero** | Visual design, motion design | — |
| **About** | Product thinking, storytelling | — |
| **Projects** | All technical + taste skills | Appointment booking, E-commerce, Finance tracker |
| **Skills** | Technical inventory | — |
| **Contact** | Accessibility, form UX | — |
| **Resume** | Professional summary | CV PDF download |

---

## 5. AI Taste Skills (For This Build)

When I (the AI) build your portfolio, I'm applying these taste principles:

- **Light & warm palette:** Creams, soft peaches, warm whites, sage/terracotta accents — not dark/moody
- **Approachable typography:** Rounded sans-serif, generous line height, friendly scale
- **Micro-interactions:** Subtle hover lifts, gentle fades, spring-based animations (not jarring)
- **Whitespace first:** Room to breathe, no cluttered sections
- **Accessibility by default:** Skip links, focus rings, color contrast, semantic HTML
- **Performance conscious:** Astro islands, minimal client-side JS, optimized images

---

## 6. Next Steps for You

1. **Drop your CV PDF** into `public/assets/carl-interino-cv.pdf`
2. **Review the project examples** above — tell me which ones reflect your real work
3. **Share any real project links** you want featured (GitHub repos, live demos)
4. **Confirm the stack** (Astro + React + Tailwind + Framer Motion) — then I'll scaffold the code
