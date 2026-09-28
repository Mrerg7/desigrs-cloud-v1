# desigrs.cloud

Premium domain sales site for **desigrs.cloud** — optimized for SEO, conversion, mobile UX, and Cloudflare edge delivery.

Live: [https://desigrs.cloud/](https://desigrs.cloud/)

## Stack

- Astro 7 (static output)
- Tailwind CSS v4
- Content Collections
- Cloudflare Workers Static Assets (`wrangler`)
- Schema.org (Product, Organization, FAQPage, WebSite)
- XML sitemap + robots.txt
- Dark/light theme toggle

## Features

- Above-the-fold domain + price + Buy Now / Make Offer / Contact Agent
- Trust signals, social proof, FAQ, exit-intent offer capture
- Portfolio marketplace with search + filters (price, TLD, length, category)
- Blog guides (valuation, .cloud trends, escrow checklist)
- Inquiry form with validation + mailto handoff
- Analytics hooks via `window.desigrsTrack` / `dataLayer`

## Development

```bash
npm install
npm run dev -- --port 4327 --host 127.0.0.1
```

## Build & Deploy

```bash
npm run build
npx wrangler deploy
```

Or:

```bash
npm run deploy
```

## Acquisition

Contact: sales@desertrich.com  
Asking price: $7,500 USD

## Changelog

See [`/changelog/`](./src/pages/changelog/index.astro) and the deployed `/changelog/` page.
