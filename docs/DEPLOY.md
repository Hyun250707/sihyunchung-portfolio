# Deployment Guide

Follow these steps to publish the portfolio on Vercel and connect your custom domain.

## 1. Push to GitHub

If you don't have the GitHub CLI, create a repo manually:

1. Go to [github.com/new](https://github.com/new)
2. Name it `sihyunchung-portfolio` (public or private)
3. Do **not** initialize with README (this project already has one)

Then in your terminal:

```powershell
cd C:\Users\User\Projects\sihyunchung-portfolio
git add .
git commit -m "Initial portfolio site with Next.js and bilingual support"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sihyunchung-portfolio.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## 2. Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with your GitHub account
2. Click **Add New → Project**
3. Import `sihyunchung-portfolio`
4. Keep default settings:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: (default)
   - **Install Command**: `npm install`
5. Click **Deploy**

Your site will be live at `https://sihyunchung-portfolio.vercel.app` (or similar).

## 3. Connect custom domain

See [DOMAIN_SETUP.md](./DOMAIN_SETUP.md) for DNS records to connect:

- `sihyunchung.dev` (primary)
- `www.sihyunchung.dev` (redirect)
- `sienna.sihyunchung.dev` (alias)

In Vercel → **Project Settings → Domains**, add all three domains after purchase.

## 4. Post-deploy checklist

- [ ] Visit `/en` and `/ko` on your Vercel URL
- [ ] Confirm language toggle works
- [ ] Test project links (demo / repo)
- [ ] Share a link and verify Open Graph preview
- [ ] After domain setup: test `https://sihyunchung.dev/en`

## Local development

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Updating content

Edit JSON files in `content/` and push to GitHub — Vercel redeploys automatically.
