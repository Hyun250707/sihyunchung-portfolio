# Sihyun Chung / Sienna — Portfolio

A minimal, bilingual (English / Korean) portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and next-intl.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to `/en` or `/ko`.

## Content

Edit these files to update your portfolio without touching component code:

| File | Purpose |
|------|---------|
| `content/profile.en.json` | About section (English) |
| `content/profile.ko.json` | About section (Korean) |
| `content/projects.json` | Project list (both locales) |
| `messages/en.json` | UI labels (English) |
| `messages/ko.json` | UI labels (Korean) |

## Deploy to Vercel

1. Push this repo to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   gh repo create sihyunchung-portfolio --public --source=. --push
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Deploy with default Next.js settings (no env vars required).

Your site will be live at `https://your-project.vercel.app`.

## Custom Domain Setup

### Step 1: Purchase domain

Buy **sihyunchung.dev** from [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/), [Namecheap](https://www.namecheap.com/), or similar (~$12–15/year for `.dev`).

### Step 2: Add domains in Vercel

In your Vercel project → **Settings → Domains**, add:

- `sihyunchung.dev` (primary)
- `www.sihyunchung.dev` (redirect to apex)
- `sienna.sihyunchung.dev` (alias subdomain)

### Step 3: Configure DNS

At your domain registrar, add these records (Vercel will show exact values):

| Type | Name | Value |
|------|------|-------|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |
| CNAME | `sienna` | `cname.vercel-dns.com` |

DNS propagation can take up to 48 hours; usually it's much faster. Vercel automatically provisions SSL.

### Step 4 (optional): Add sienna.dev later

If you purchase `sienna.dev`, add it in Vercel and set a redirect to `sihyunchung.dev`.

## Project Structure

```
app/[locale]/     # Localized pages
components/       # UI sections
content/          # Portfolio data (JSON)
messages/         # i18n UI strings
i18n/             # Routing & navigation config
```

## License

Private — all rights reserved.
