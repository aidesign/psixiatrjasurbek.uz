# Dr. Jasurbek Jumanazar o‘g‘li — Clinical & Academic Landing Page

Official trilingual (`UZ`, `RU`, `EN`) landing page for **Psychiatrist Dr. Jasurbek Jumanazar o‘g‘li (Egamberdiyev Jasur Jumanazar ugli)** — Shox MED Private Clinic & Assistant Lecturer in Pharmacology at Andijan State Medical Institute.

- **Production (Cloudflare Workers):** https://psixiatrjasurbek.uz
- **GitHub Pages Preview:** https://aidesign.github.io/psixiatrjasurbek.uz/

## Technology Stack

- **Framework:** Astro (static pre-rendered output)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with self-hosted `@fontsource` Cormorant Garamond, Manrope, and JetBrains Mono
- **Interactive Islands:** React 19
- **3D & Motion:** Three.js (dynamic-imported interactive Neural Equilibrium lemniscate), GSAP + ScrollTrigger, Lenis smooth scroll
- **SEO / GEO / AEO:** Pre-rendered `/`, `/ru/`, `/en/` routes, `hreflang` matrix, Schema.org JSON-LD (`Physician`, `MedicalClinic`, `ScholarlyArticle`, `FAQPage`, `ProfilePage`), `/sitemap-index.xml`, AI-crawler-welcoming `/robots.txt`, and `/llms.txt`
- **Deploy:** GitHub Actions + Cloudflare Workers Static Assets (`wrangler.jsonc`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Local Cloudflare Preview

```bash
npm run build
npx wrangler dev
```

## Deploy to Cloudflare Workers

```bash
# Optional: set custom domain for canonical URLs & sitemap
SITE_URL=https://psixiatrjasurbek.uz npm run build
npx wrangler deploy
```

### GitHub Actions Automatic Deployment

Push this repository to GitHub and configure two repository secrets in **Settings → Secrets and variables → Actions**:
- `CLOUDFLARE_API_TOKEN` (Cloudflare API token with **Workers Scripts: Edit** permission)
- `CLOUDFLARE_ACCOUNT_ID` (your Cloudflare Account ID)

Every push to `main` builds and deploys automatically via `.github/workflows/deploy.yml`.
