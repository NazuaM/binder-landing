# Binder Landing Page

A single‑page marketing site for the “Binder” brand. It features a hero section, an about section with CTA, a body section with feature cards and a waitlist banner, plus a footer with social and navigation links.

## Tech Stack
- React 19 + Vite
- Tailwind CSS (PostCSS + Autoprefixer)
- JavaScript (ESM), HTML, CSS

## Features
- Fully responsive single‑page layout
- Componentized sections (Hero, About, Body, Footer)
- Tailwind‑driven styling with custom gradients
- CTA button interaction and waitlist banner

## Project Structure
- [index.html](index.html): HTML shell
- [src/main.jsx](src/main.jsx): React entry
- [src/App.jsx](src/App.jsx): Page layout
- [src/Hero.jsx](src/Hero.jsx): Hero + navigation
- [src/About.jsx](src/About.jsx): About section + CTA button
- [src/Body.jsx](src/Body.jsx): Cards, steps, and waitlist CTA
- [src/footer.jsx](src/footer.jsx): Footer
- [src/index.css](src/index.css): Tailwind base + global styles
- [tailwind.config.js](tailwind.config.js): Tailwind theme config

## Scripts
- `npm run dev` — start dev server
- `npm run build` — build for production
- `npm run preview` — preview production build
- `npm run lint` — run ESLint

## Getting Started
1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`

## Screenshots
![Homepage Preview](src/assets/demo.png)

## Notes
- Images live in [src/assets](src/assets).
