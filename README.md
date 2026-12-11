# Lazy Gamer Zone — static catalogue site

Static rebuild of the Lazy Gamer Zone catalogue for hosting on Vercel (or any static host).

## Files
- `index.html` — page structure
- `assets/styles.css` — styling
- `assets/app.js` — search, filters, sorting and product rendering
- `assets/products.js` — the product data (58 items from the live catalogue, 11 Dec 2026)

## Notes
- This is a static catalogue: there is no checkout. Each product has an "Order on WhatsApp" button linking to the store's WhatsApp number.
- Product images are hosted on the store's existing CDN. If any image breaks, replace it in `assets/products.js` or move the images into `assets/`.
- Product names, prices and stock status come from the live catalogue at build time; refresh `assets/products.js` when the store changes.

## Deploy to Vercel
1. Put this folder in a Git repository (or use the folder directly).
2. In Vercel: **Add New → Project**, import the repository/folder.
3. Framework preset: **Other**. Build command: none. Output directory: `.` (the project root).
4. Deploy. Vercel gives you a `*.vercel.app` URL; connect your custom domain in Settings → Domains.

Or with the CLI from this folder:

```bash
npx vercel
```

Follow the prompts. For a production deploy: `npx vercel --prod`.
