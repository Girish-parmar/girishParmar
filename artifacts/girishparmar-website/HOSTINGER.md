# Hostinger Deployment Guide

## 1. Build Command

```bash
npm install
npm run build
```

This creates a `dist/` folder with the production static files.

## 2. Recommended Upload Structure for Hostinger

Upload the **contents** of the `dist/` folder (not the folder itself) into your domain's `public_html` directory:

```
public_html/
├── index.html
├── .htaccess
├── assets/
│   ├── index-xxxxx.js
│   └── index-xxxxx.css
├── favicon.svg
└── (any other public files)
```

## 3. .htaccess

The `.htaccess` file is already included in `public/.htaccess` and will be copied to `dist/` on build.  
It enables SPA routing so React Router works on refresh and direct links.

## 4. Final Checklist Before Going Live

- [ ] Replace all placeholder links in `src/data/content.json`
  - WhatsApp group link
  - Google Form links
  - Any other external URLs
- [ ] Update `siteMeta.title` and `siteMeta.description` if needed
- [ ] Confirm favicon path (`/favicon.svg` or replace with your own)
- [ ] Run `npm run build` locally and test the `dist/` folder
- [ ] Upload contents of `dist/` to Hostinger `public_html`
- [ ] Verify `.htaccess` is present in `public_html`
- [ ] Test these on mobile and desktop:
  - Home, About, Expertise, Courses, Contact
  - Direct URL access (e.g. yourdomain.com/about)
  - Page refresh on any route
  - Hamburger menu
  - Sticky WhatsApp button (mobile)
  - All external links open in new tab
- [ ] Check page titles and meta descriptions update correctly
- [ ] Confirm no console errors in browser DevTools

## Notes

- Fully static — no API, no database
- All content controlled via `src/data/content.json`
- Mobile-first responsive design with hamburger menu and sticky WhatsApp CTA
- Fast loading (Vite production build with minification)
