# Carl Interino Portfolio — Project Plan

**Goal:** Ship to production (GitHub Pages) TODAY  
**Repo:** `carlinterino.github.io`  
**Branch strategy:** `main` / `develop` / `feature/*` / `staging` / `release/*`

---

## 1. Tech Stack (Show-Off Stack)

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Site builder | **Astro** | Static site, GitHub Pages ready, islands architecture |
| UI components | **React** | Interactive components, state, show off React skills |
| Styling | **Tailwind CSS** | Utility-first, light/warm design system |
| Animations | **Framer Motion** | Page transitions, hover effects, scroll reveals |
| Icons | **Lucide React** | Clean approachable icons |
| Fonts | Google Fonts (Inter + Plus Jakarta Sans) | Warm, readable typography |
| Deploy | GitHub Actions → GitHub Pages | CI/CD to `carlinterino.github.io` |

---

## 2. Branching Strategy (GitHub Flow + Release Branches)

```
main          ← Production (deployed to GitHub Pages)
develop       ← Integration branch (all features merge here)
feature/*     ← Individual features (hero, projects, contact, etc.)
staging       ← Pre-prod, final QA before release
release/*     ← Release candidates, version bumps, hotfixes
```

### Rules
- `main` = production, only deploys from here
- `develop` = where all feature work integrates
- Never push directly to `main` or `develop` — use PRs
- `release/*` cut from `develop`, merged to `main` + `develop` when done

### Branch naming examples
- `feature/hero-section`
- `feature/projects-grid`
- `feature/contact-form`
- `release/v1.0.0`
- `staging` (long-lived pre-prod)

---

## 3. Sections & Pages

| Section | Route | Component | Status |
|---------|-------|-----------|--------|
| Hero | `/` | `Hero.astro` + `HeroClient.tsx` | To build |
| About | `/about` | `About.astro` | To build |
| Projects | `/projects` | `Projects.astro` + `ProjectCard.tsx` | To build |
| Skills | `/skills` | `Skills.astro` + `SkillTags.tsx` | To build |
| Contact | `/contact` | `Contact.astro` + `ContactForm.tsx` | To build |
| Resume | `/resume` | `Resume.astro` (PDF download) | To build |
| 404 | `/404` | `404.astro` | To build |

---

## 4. Milestones (Ship Today)

| Milestone | Task | Target |
|-----------|------|--------|
| M1 | Scaffold Astro + Tailwind + Framer Motion | Done |
| M2 | Design system tokens (light/warm) | Done |
| M3 | Build all sections (Hero, About, Projects, Skills, Contact, Resume) | Done |
| M4 | Add animations & micro-interactions | Done |
| M5 | Integrate CV (PDF placeholder → real file) | Pending your CV file |
| M6 | Cut `release/v1.0.0`, merge to `main` | Done |
| M7 | Deploy to GitHub Pages | Done |

---

## 5. CV Integration

**Status:** ⏳ Waiting for your CV PDF  
**Location:** `public/assets/carl-interino-cv.pdf`  
**Action:** Drop your CV PDF into `public/assets/` and update the resume download link in `src/components/ResumeDownload.astro`

---

## 6. Files to Create

```
carlinterino.github.io/
├── astro.config.mjs
├── tailwind.config.cjs
├── package.json
├── tsconfig.json
├── README.md
├── docs/
│   ├── PROJECT_PLAN.md          (this file)
│   ├── SKILLS_FRAMEWORK.md
│   ├── DESIGN_SYSTEM.md
│   ├── CONTENT_STRUCTURE.md
│   └── DEPLOYMENT_GUIDE.md
├── public/
│   ├── assets/
│   │   └── carl-interino-cv.pdf   (placeholder)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── nav/
│   │   ├── sections/
│   │   ├── ui/
│   │   └── layout.astro
│   ├── layouts/
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── projects.astro
│   │   ├── skills.astro
│   │   ├── contact.astro
│   │   ├── resume.astro
│   │   └── 404.astro
│   ├── content/
│   │   └── config.ts
│   └── styles/
│       └── globals.css
└── .github/
    └── workflows/
        └── deploy.yml
```

---

## 7. Git Commands to Run (Once Scaffolded)

```bash
# 1. Initialize develop branch
git checkout -b develop
git push -u origin develop

# 2. Create feature branches as needed
git checkout -b feature/hero-section develop
# ... build ...
git checkout develop
git merge --no-ff feature/hero-section
git push origin develop

# 3. When ready for release
git checkout -b release/v1.0.0 develop
# ... final QA ...
git checkout main
git merge --no-ff release/v1.0.0
git tag v1.0.0
git push origin main --tags
git checkout develop
git merge --no-ff release/v1.0.0
git push origin develop
git branch -d release/v1.0.0
```

---

## 8. Definition of Done (Ship Criteria)

- [ ] All sections built and responsive (mobile + desktop)
- [ ] Light/warm theme applied consistently
- [ ] Framer Motion animations on page load + scroll
- [ ] Contact form functional (or placeholder with clear TODO)
- [ ] Resume download link works (once CV PDF added)
- [ ] GitHub Actions deploy workflow configured
- [ ] Site live at `https://carlinterino.github.io`
