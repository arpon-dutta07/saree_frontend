# Aarohi: luxury saree storefront (concept)

A one-page storefront for an imagined handwoven-saree label, built to show
what a premium Indian fashion site can feel like on the web.

> **Concept project.** Aarohi is not a real brand. Products, prices, addresses
> and phone numbers are placeholders.

## Stack

- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Framer Motion for entrances and parallax, Lenis for smooth scrolling
- Three.js for the "Living Silk" cloth simulation

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

The intro video plays once per browser. Add `?intro` to the URL to see it again.

## Project layout

```
app/                  layout and home page
components/           one folder per section (hero, corridor, silk, contact, footer...)
lib/                  animation presets
public/sarees/        product photos (WebP)
public/intro/         intro video, landscape and portrait cuts
scripts/              make-transparent.js: key a dark background out of a cutout
```
