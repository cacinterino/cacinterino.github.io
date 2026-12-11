# Deployment Guide — Carl Interino Portfolio

**Target:** GitHub Pages at `https://carlinterino.github.io`  
**CI/CD:** GitHub Actions  
**Stack:** Astro (static output)

---

## 1. Repository Settings

In your GitHub repo (`carlinterino.github.go`):

1. Go to **Settings → Pages**
2. **Build and deployment → Source:** GitHub Actions
3. Save

---

## 2. GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build Astro site
        run: npm run build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    needs: build
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

---

## 3. Local Build & Preview

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Preview locally
npm run preview

# Output goes to ./dist/
```

---

## 4. Release Flow to Production

```bash
# On develop branch, after all features merged
git checkout -b release/v1.0.0 develop

# Final QA, version bump in package.json if needed
# Test build locally
npm run build

# Merge to main (triggers GitHub Pages deploy)
git checkout main
git merge --no-ff release/v1.0.0
git tag v1.0.0
git push origin main --tags

# Merge back to develop
git checkout develop
git merge --no-ff release/v1.0.0
git push origin develop

# Clean up
git branch -d release/v1.0.0
```

---

## 5. Verify Deployment

1. Check **Actions** tab in GitHub repo — workflow should run on push to `main`
2. Visit **Settings → Pages** — should show your site URL
3. Open `https://carlinterino.github.io` — confirm site is live
4. Test: navigation, animations, contact form, resume download

---

## 6. Troubleshooting

| Issue | Fix |
|-------|-----|
| 404 on load | Ensure `astro.config.mjs` `site` is set and `build.format` is `file` or `directory` |
| Styles missing | Ensure Tailwind CSS is installed and configured in `tailwind.config.cjs` |
| Images broken | Place images in `public/` and reference from root (e.g., `/assets/image.jpg`) |
| Deploy fails | Check GitHub Actions logs; ensure `main` branch has write permissions for Pages |

---

## 7. Pre-Flight Checklist (Before Merge to Main)

- [ ] `npm run build` succeeds locally
- [ ] All internal links work (`/about`, `/projects`, `/contact`, `/resume`)
- [ ] Mobile responsive (test on phone or DevTools)
- [ ] Animations play without errors
- [ ] CV PDF added to `public/assets/carl-interino-cv.pdf` (if ready)
- [ ] Contact form has TODO note or working endpoint
- [ ] GitHub Pages source set to GitHub Actions
- [ ] `main` branch protected (optional but recommended)
