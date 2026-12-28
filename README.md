# VernoraTech

A React and Vite showcase with 21 designs. See [the review](VernoraTech-Review.md) for findings, tests and launch checks.

## Run locally

Use Node 24 and npm. From the extracted directory run

```sh
npm ci
npm run dev
```

For a production preview run

```sh
npm run lint
npm test
npm run build
npm run preview
```

Vercel should build with npm run build and serve dist. Keep the SPA rewrite in vercel.json. Install dev and platform-specific optional dependencies in the build environment for Sharp. Development uses original screenshots. Production generates smaller WebP files under dist/previews.

## Content and enquiries

- Edit designs, pricing and business picker options in src/data/products.js. Keep slugs stable. Use public/shots/SLUG.webp for desktop and public/shots/SLUG-mobile.webp for mobile. Set mobile to false when unavailable. Set price to null to hide a draft price.
- Update contact details and FAQs in src/data/site.js.
- Without EmailJS the email button opens the visitor’s email client. For direct sending, copy .env.example to .env.local, set all three public client values locally and in the hosting environment, then rebuild. Configure the EmailJS template to use from_name, from_email, subject, message and initials. Keep the destination address fixed in the template. Never put private keys into VITE_ variables.
- WhatsApp opens a draft. The visitor must send it. There is no database or order processing.

## Link previews

The build writes a page with preview tags for every design. Picture addresses use `SITE_URL` if set, then Vercel's address, then https://www.vernoratech.in.

See [design notes](DESIGN-NOTES.md) for the reasons behind the design.
