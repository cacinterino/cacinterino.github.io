# Design Proposal (by Opencode)

Based on analysis of https://robin-noguier.com/ and general portfolio design principles.

## What I Learned from Robin Noguier's Site

| Element | Observation |
|---------|-------------|
| **Animation system** | State-machine driven page transitions with clip-path wipes |
| **Wipe effect** | `clip-path: inset(0 X% 0 0)` — curtain slides from right to reveal |
| **Slide effect** | `translate3d` — subtle slide-in on enter |
| **Fade effect** | Opacity interpolation between states |
| **Duration** | 650ms per transition |
| **Easing** | `easeOutSine` |
| **Color system** | Dynamic CMS-driven colors (primary, secondary, description) |
| **Layout** | Full-screen fixed sections, position absolute overlays |
| **Copy style** | Minimal, bold, direct ("Only one more designer left!!!") |
| **Tech** | Next.js + Prismic CMS + styled-jsx |

## Proposed Visual Direction

Since we're building with plain HTML/CSS/JS (no Next.js/CMS), I'll adapt the animation concepts to vanilla web tech.

### Theme
- **Dark mode first** (deep charcoal/navy background)
- **Primary accent:** Vibrant violet/purple (#8b5cf6 or similar) — used for wipes, CTAs, highlights
- **Secondary accent:** Cyan/teal for contrast (#06b6d4)
- **Text:** Off-white (#f3f4f6) for headings, gray (#9ca3af) for body

### Typography
- **Headings:** Plus Jakarta Sans (bold, tight tracking, all-caps for small labels)
- **Body:** Inter (highly readable, 18-20px)
- **Accent/Mono:** JetBrains Mono or similar for labels, tags, code

### Layout
- **Full-screen hero** with clip-path wipe entrance animation
- **Fixed-position nav** (transparent on load, solid on scroll)
- **Section-based scroll reveals** (elements fade/slide up as they enter viewport)
- **Project cards** with hover lift + border glow
- **Asymmetric grids** for projects section

## Proposed Animations / Interactions

1. **Page load wipe** — Full-screen colored overlay wipes away on load (650ms, ease-out)
2. **Scroll reveal** — Sections fade in + slide up slightly as you scroll (Intersection Observer)
3. **Project card hover** — Lift + border glow + inner shadow
4. **CTA button** — Scale down on press, gradient background shift
5. **Nav link hover** — Underline slide or text glow
6. **Custom cursor** (optional) — Small circle that expands on links

## Proposed Components

1. **Navigation** — Fixed top, logo left, links right, hamburger on mobile, blur background on scroll
2. **Hero section** — Large heading with gradient text, subtitle, two CTAs, decorative background blob
3. **About section** — Two-column layout (text + stats), scroll-triggered counter animation
4. **Projects section** — Grid of cards with image placeholders, tags, live/GitHub links, hover effects
5. **Skills section** — Categorized pill tags with subtle hover scale
6. **Contact section** — Form on one side, contact info + socials on other, glassmorphism card
7. **Resume section** — Download card with PDF link
8. **Footer** — Minimal, copyright + credit

## Files to Create

- `css/design-tokens.css` — CSS variables (colors, spacing, typography, breakpoints, transitions)
- `css/components.css` — Reusable components (buttons, cards, badges, tags)
- `css/layout.css` — Page layout and section styles
- `css/animations.css` — Keyframes (wipe, fade-in-up, scale, glow)
- `js/main.js` — Mobile nav, scroll reveal (Intersection Observer), form handling, cursor
- `index.html` — Main portfolio page

## Design Tokens (Draft)

```css
:root {
  /* Colors */
  --color-bg: #0a0a0f;
  --color-surface: #11111a;
  --color-text: #f3f4f6;
  --color-text-muted: #9ca3af;
  --color-primary: #8b5cf6;
  --color-primary-glow: rgba(139, 92, 246, 0.4);
  --color-accent: #06b6d4;
  
  /* Typography */
  --font-heading: 'Plus Jakarta Sans', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  
  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 300ms ease;
  --transition-slow: 650ms ease-out;
  
  /* Breakpoints */
  --bp-sm: 640px;
  --bp-md: 768px;
  --bp-lg: 1024px;
  --bp-xl: 1280px;
}
```
