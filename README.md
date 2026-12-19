# Mahmoud Mamdouh Hassan — Portfolio

Production-ready, bilingual (English / Arabic RTL) portfolio web application for **Mahmoud Mamdouh Hassan** (Data Analyst | Software Engineering Student at AASTMT, Giza, Egypt).

## Project Structure

```text
.
├── index.html
├── vercel.json
├── README.md
├── styles/
│   ├── tokens.css        # Light-mode design tokens (#0EA5E9 accent, #0F172A slate)
│   ├── layout.css        # Grid systems, sticky header, responsive breakpoints
│   └── components.css    # Cards, badges, filters, case-study drawer, form states
├── scripts/
│   ├── i18n.js           # English / Arabic RTL switcher with localStorage persistence
│   ├── filters.js        # Project category filtering (All, Data & SQL, Systems & CI, Mobile)
│   └── interactions.js   # Case-study drawer, copy-to-clipboard, mobile nav, form validation
└── assets/               # SVG project architecture previews & certificate visuals
```

## Local Preview

Run a local static server from the project root:

```bash
# Python 3
python -m http.server 8080

# Or Node.js
npx serve . -l 8080
```

Then open `http://localhost:8080` in your browser.

## Asset Swap Guide (CV, Screenshots & Certificates)

Replace any placeholder file in `assets/` using the exact same filename (or update the corresponding `src` in `index.html` and `scripts/interactions.js`) so all relative paths stay intact on Vercel:

| Purpose | Exact Path |
| --- | --- |
| Resume / CV Download (Hero CTA) | `assets/Mahmoud_Mamdouh_CV.pdf` |
| Hero BI Dashboard Visual | `assets/hero-dashboard.svg` |
| Payment Ledger CI Pipeline | `assets/project-ledger.svg` |
| Matrix Multiplication Benchmark | `assets/project-matrix.svg` |
| DISCOVER EGYPT Flutter App | `assets/project-egypt.svg` |
| Physiotherapy Dataset & Guides | `assets/project-physio.svg` |
| Relational SQL Databases | `assets/project-sql.svg` |
| NTI / ITIDA Certificate | `assets/cert-nti.svg` |
| ODC Machine Learning Certificate | `assets/cert-odc-ml.svg` |
| ODC Gen AI Certificate | `assets/cert-odc-genai.svg` |

> **Note:** Until you add `assets/Mahmoud_Mamdouh_CV.pdf`, the Hero **Download CV (PDF)** button serves as a ready-to-wire slot pointing to that exact path.

## Vercel Deployment

### Option 1: Vercel Dashboard (Git Import)

1. Go to [vercel.com/new](https://vercel.com/new) and import `melsalky-prog/port`.
2. Configure the project settings:
   - **Production Branch**: `main`
   - **Framework Preset**: Other
   - **Build Command**: *(leave empty)*
   - **Output Directory**: `.`
3. Click **Deploy**. `vercel.json` automatically applies `cleanUrls`, security headers (`X-Content-Type-Options`, `Referrer-Policy`), and long-lived caching for `/assets/*`.

### Option 2: Vercel CLI

```bash
npx vercel --prod
```

## GitHub Pages Deployment

1. Initialize Git and push to your repository:

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

2. Enable GitHub Pages via GitHub CLI (or in **Repository Settings -> Pages -> Deploy from `main` branch / `(root)`**):

```bash
gh repo create YOUR_REPO --public --source=. --remote=origin --push
gh api -X POST repos/YOUR_USERNAME/YOUR_REPO/pages -f source[branch]=main -f source[path]=/
```
