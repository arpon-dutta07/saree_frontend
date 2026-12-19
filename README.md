# Aarohi: luxury saree storefront (concept)

A storefront for an imagined handwoven-saree label, built to show what a
premium Indian fashion site can feel like on the web, with a working shop
behind it: saree pages, a bag, checkout with Razorpay, orders in MongoDB.

> **Concept project.** Aarohi is not a real brand. Products, prices, addresses
> and phone numbers are placeholders, and the site says so in its footer and
> on the policies page. Use Razorpay **test** keys only.

## What it does

- **Intro film** that plays once per browser, with a portrait cut for phones.
- **New Arrivals and Heritage** collections: 4 sarees each, prices shown,
  details on hover (or on the tapped card on a phone), swipe row on phones.
- **A page for every saree** (`/sarees/<id>`): photo that zooms in where you
  point or tap, description, delivery, returns and care, related sarees.
- **Search and filters** over all 14 sarees: by name, weave, craft or colour
  ("green" finds every green saree), filtered by collection.
- **Bag** kept in the browser, and **checkout** (`/checkout`): the server
  prices the order from the product list, opens a Razorpay payment, checks
  Razorpay's signature and saves the order in MongoDB Atlas.
- **Order page** (`/order/<number>`) that shows whether the order is paid. If
  the browser closed mid-payment, it asks Razorpay and catches up.
- **Admin** (`/admin`): password-protected list of orders with totals.
- **Living Silk**: a real-time Three.js cloth simulation with the brand woven
  in. "See it in silk" swatches re-dye it in the shades of real sarees.
- **Contact form and newsletter** open the visitor's email app, addressed to
  the concierge. Nothing pretends to send.
- **/policies**: shipping, returns, saree care, privacy and terms.

Without the keys below the site still works: checkout turns into "Send order
by email" and nothing else changes.

## Stack

- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Framer Motion for entrances and parallax, Lenis for smooth scrolling
- Three.js for the "Living Silk" cloth simulation
- MongoDB Atlas (official `mongodb` driver) and Razorpay (REST API + Checkout)
- All images WebP through `next/image`: the first visit loads about 2 MB of
  images and code plus a 0.5 MB intro video

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

The intro video plays once per browser. Add `?intro` to the URL to see it again.

## Switch on payments and orders

Copy `.env.example` to `.env.local` and fill in:

| Variable | Where it comes from |
| --- | --- |
| `MONGODB_URI` | Atlas > your cluster > Connect > Drivers. Put your database user's password in it. |
| `MONGODB_DB` | Optional. Database name, `aarohi` by default. |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Razorpay dashboard in **Test Mode** > Account & Settings > API Keys > Generate. |
| `ADMIN_PASSWORD` | Any long password. It opens `/admin`. |

In Atlas, Network Access must allow the server's IP (`0.0.0.0/0` for Vercel).
On Vercel, add the same variables under Project > Settings > Environment
Variables and redeploy.

To try a payment in test mode, check out and pay by UPI with the ID
`success@razorpay`. No real money moves with test keys.

## Change the details

| What | Where |
| --- | --- |
| Email, phone, hours, studios, Instagram, Pinterest | `lib/site.ts` |
| Sarees: names, weaves, prices, photos, colours, descriptions | `lib/products.ts` |
| Policies text | `app/policies/page.tsx` |

Instagram and Pinterest icons only appear once a link is set in `lib/site.ts`.

## Project layout

```
app/                  home page, policies, favicon
app/(shop)/           saree pages, checkout and order pages (shared navbar + footer)
app/admin/            orders list and sign-in
app/api/orders/       start an order, confirm a payment
components/           one folder per section (hero, nav, collection, corridor,
                      silk, contact, footer) plus shop/ and product/
lib/                  site details, products, bag store, database, Razorpay, admin
public/sarees/        product photos (WebP)
public/brand/         the lotus logo
public/intro/         intro video, landscape and portrait cuts
scripts/              make-transparent.js: key a dark background out of a cutout
```
