# Aarohi: luxury saree storefront (concept)

A storefront for an imagined handwoven-saree label, built to show what a
premium Indian fashion site can feel like on the web.

> **Concept project.** Aarohi is not a real brand. Products, prices, addresses
> and phone numbers are placeholders, and the site says so in its footer and
> on the policies page.

## What it does

- **Intro film** that plays once per browser, with a portrait cut for phones.
- **New Arrivals and Heritage** collections: 4 sarees each, prices shown,
  details on hover (or on the tapped card on a phone), swipe row on phones.
- **Search and filters** over all 14 sarees: by name, weave, craft or colour
  ("green" finds every green saree), filtered by collection.
- **Bag** kept in the browser. "Request this order" opens an email to the
  concierge with the order already written, since there is no payment backend.
- **Living Silk**: a real-time Three.js cloth simulation with the brand woven
  in. "See it in silk" swatches re-dye it in the shades of real sarees.
- **Contact form and newsletter** open the visitor's email app, addressed to
  the concierge. Nothing pretends to send.
- **/policies**: shipping, returns, saree care, privacy and terms.

## Stack

- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Framer Motion for entrances and parallax, Lenis for smooth scrolling
- Three.js for the "Living Silk" cloth simulation
- All images WebP through `next/image`: the first visit loads about 2 MB of
  images and code plus a 0.5 MB intro video

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

The intro video plays once per browser. Add `?intro` to the URL to see it again.

## Change the details

| What | Where |
| --- | --- |
| Email, phone, hours, studios, Instagram, Pinterest | `lib/site.ts` |
| Sarees: names, weaves, prices, photos, colours | `lib/products.ts` |
| Policies text | `app/policies/page.tsx` |

Instagram and Pinterest icons only appear once a link is set in `lib/site.ts`.

## Project layout

```
app/                  layout, home page, policies page, favicon
components/           one folder per section (hero, nav, collection, corridor,
                      silk, contact, footer) plus shop/ (search panel, bag)
lib/                  site details, products, bag store, animation presets
public/sarees/        product photos (WebP)
public/brand/         the lotus logo
public/intro/         intro video, landscape and portrait cuts
scripts/              make-transparent.js: key a dark background out of a cutout
```
