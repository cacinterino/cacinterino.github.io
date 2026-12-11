# Design System — Carl Interino Portfolio

**Theme:** Light, warm, approachable  
**Vibe:** Friendly, confident, inviting — not dark or corporate  
**Primary accent:** Warm terracotta / soft orange  
**Secondary accent:** Sage green  
**Background:** Warm off-white / cream

---

## 1. Color Tokens

```css
:root {
  /* Backgrounds */
  --color-bg: #fdfaf6;           /* warm cream */
  --color-surface: #ffffff;       /* pure white cards */
  --color-surface-alt: #f5efe7;   /* slightly warmer surface */

  /* Text */
  --color-text-primary: #3a2e25;   /* warm charcoal brown */
  --color-text-secondary: #6b5b52; /* muted warm brown */
  --color-text-muted: #a8988f;     /* soft gray-brown */

  /* Accents */
  --color-primary: #e07a5f;        /* warm terracotta */
  --color-primary-hover: #c46a4e;
  --color-primary-glow: rgba(224, 122, 95, 0.15);
  --color-accent: #8a9a5b;         /* sage green */
  --color-accent-hover: #7a8a4e;

  /* States */
  --color-success: #4c9a72;
  --color-warning: #d9a441;
  --color-error: #c05c5c;

  /* Borders & dividers */
  --color-border: #e8dccf;
  --color-focus: #e07a5f;
}
```

---

## 2. Typography

| Use Case | Font Family | Weight | Size | Line Height |
|----------|-------------|--------|------|-------------|
| Headings (h1-h2) | Plus Jakarta Sans | 600-700 | 2.5rem / 2rem | 1.2 |
| Headings (h3-h6) | Plus Jakarta Sans | 500-600 | 1.5rem / 1.25rem | 1.3 |
| Body text | Inter | 400-500 | 1rem (16px) | 1.6 |
| Small labels | Inter | 500 | 0.875rem | 1.4 |
| Mono / code | JetBrains Mono | 400 | 0.875rem | 1.5 |

**Google Fonts import:**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
```

---

## 3. Spacing Scale

| Token | Value | Use |
|-------|-------|-----|
| `--space-1` | 0.25rem (4px) | Tight internal padding |
| `--space-2` | 0.5rem (8px) | Component gaps |
| `--space-3` | 0.75rem (12px) | Small section gaps |
| `--space-4` | 1rem (16px) | Standard padding |
| `--space-6` | 1.5rem (24px) | Section spacing |
| `--space-8` | 2rem (32px) | Large section spacing |
| `--space-12` | 3rem (48px) | Hero padding |
| `--space-16` | 4rem (64px) | Max section padding |

---

## 4. Border Radius

| Token | Value | Use |
|-------|-------|-----|
| `--radius-sm` | 0.375rem (6px) | Buttons, badges |
| `--radius-md` | 0.5rem (8px) | Cards, inputs |
| `--radius-lg` | 0.75rem (12px) | Modals, large cards |
| `--radius-full` | 9999px | Pills, avatars |

---

## 5. Shadows

| Token | Value | Use |
|-------|-------|-----|
| `--shadow-sm` | 0 1px 2px 0 rgb(0 0 0 / 0.05) | Subtle elevation |
| `--shadow-md` | 0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -1px rgb(0 0 0 / 0.06) | Cards, hover states |
| `--shadow-lg` | 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -2px rgb(0 0 0 / 0.05) | Modals, hero overlays |
| `--shadow-glow` | 0 0 20px rgba(224, 122, 95, 0.2) | Primary accent glow on hover |

---

## 6. Transitions & Motion

| Token | Value | Use |
|-------|-------|-----|
| `--duration-fast` | 150ms | Button presses, toggle states |
| `--duration-base` | 300ms | Hover states, card lifts |
| `--duration-slow` | 650ms | Page wipes, section reveals |
| `--ease-out` | cubic-bezier(0.4, 0, 0.2, 1) | Standard exits |
| `--ease-in-out` | cubic-bezier(0.4, 0, 0.2, 1) | Balanced transitions |
| `--ease-spring` | cubic-bezier(0.175, 0.885, 0.32, 1.275) | Playful bounces (Framer Motion) |

---

## 7. Component Patterns

### Buttons
- **Primary:** Terracotta background, white text, shadow-glow on hover, scale-down on press
- **Outline:** Transparent background, terracotta border, terracotta text, fill on hover
- **Ghost:** No border, muted text, light surface fill on hover

### Cards
- White surface, subtle border, shadow-md, lift + shadow-lg on hover
- Rounded-lg, overflow-hidden for images

### Tags / Pills
- Full radius, light surface background, muted text, primary text on hover

### Navigation
- Fixed top, transparent on load, warm surface (blur) on scroll
- Active state: terracotta underline or text color

---

## 8. Accessibility Rules

- Minimum contrast ratio 4.5:1 for text on backgrounds
- All interactive elements have visible focus states (terracotta ring)
- Skip-to-content link at top of page
- ARIA labels on all icon buttons
- Color never used alone to convey meaning
