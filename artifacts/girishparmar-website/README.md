# Girish Parmar – Personal Website

Static React (Vite) site for **girishparmar.in**.

All content lives in `src/data/content.json`. No backend, no API calls.

## Quick Start

```bash
npm install
npm run dev
```

## Build for Hostinger

```bash
npm run build
```

Upload the contents of the `dist/` folder to your Hostinger public_html directory.

## Project Structure

```
girishparmar-website/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── CTAButton.jsx
│   ├── data/
│   │   └── content.json          ← All site content
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Courses.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Edit Content

Open `src/data/content.json` and update links, text, and course details. The site will reflect changes after a rebuild.

Replace the placeholder WhatsApp and Google Form links with your real ones.
