# Domain Setup Guide — sihyunchung.dev

This guide walks through connecting your custom domain to the Vercel deployment.

## Prerequisites

- Site deployed on Vercel (see [README.md](./README.md))
- Domain **sihyunchung.dev** purchased from a registrar

## Recommended registrars

| Registrar | Notes |
|-----------|-------|
| [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) | At-cost pricing, fast DNS |
| [Namecheap](https://www.namecheap.com/) | Easy UI, good support |
| [Porkbun](https://porkbun.com/) | Competitive `.dev` pricing |

## DNS records

Add these at your registrar (or Cloudflare DNS if using Cloudflare):

| Type | Host / Name | Value | TTL |
|------|-------------|-------|-----|
| **A** | `@` (apex) | `76.76.21.21` | Auto |
| **CNAME** | `www` | `cname.vercel-dns.com` | Auto |
| **CNAME** | `sienna` | `cname.vercel-dns.com` | Auto |

> Vercel may show different values in **Project → Settings → Domains**. Always use the values Vercel displays for your project.

## Vercel domain configuration

1. Open your project on [vercel.com](https://vercel.com)
2. Go to **Settings → Domains**
3. Add each domain:
   - `sihyunchung.dev`
   - `www.sihyunchung.dev` → set to redirect to `sihyunchung.dev`
   - `sienna.sihyunchung.dev`
4. Wait for **Valid Configuration** status (green checkmark)
5. SSL certificates are issued automatically

## Verification checklist

- [ ] `https://sihyunchung.dev/en` loads the portfolio
- [ ] `https://sihyunchung.dev/ko` loads the Korean version
- [ ] `https://sienna.sihyunchung.dev` shows the same site
- [ ] `https://www.sihyunchung.dev` redirects to apex
- [ ] Padlock icon (HTTPS) appears in browser

## Troubleshooting

**DNS not propagating**
- Use [dnschecker.org](https://dnschecker.org) to verify A/CNAME records globally
- Propagation can take 5 minutes to 48 hours

**SSL pending**
- Ensure DNS points correctly to Vercel
- Remove conflicting AAAA or old A records

**404 on subdomain**
- Confirm `sienna.sihyunchung.dev` is added in Vercel Domains, not just DNS

## Future: sienna.dev

If you later purchase `sienna.dev`:

1. Add `sienna.dev` in Vercel Domains
2. Set redirect: `sienna.dev` → `https://sihyunchung.dev`
3. Add DNS: A record `@` → `76.76.21.21` or CNAME as Vercel instructs
