# Abaya Emporium

Abaya Emporium is a responsive, React-based modest-fashion storefront. It presents abayas, Saudi jilbabs, khimars, niqabs, hijabs, prayer wear, and accessories in a browsable product catalog, with product details, a shopping bag, and a demo checkout flow.

## Features

- Browse collections from the home page and navigation menu.
- Search the catalog and browse products by category and subcategory.
- View product photos, descriptions, colors, available sizes, prices, and stock status.
- Add products to the shopping bag, update quantities, remove items, or buy a product directly.
- View related products and product information such as care and delivery notes.
- Try the checkout interface with Cash on Delivery or the card-form demo.
- View the storefront on desktop and mobile layouts.

## Product collections

The product catalog is maintained in `src/data/products.js`, with categories and size systems in `src/data/catalog.js`.

- **Abayas:** black, daily wear, coloured, and occasion styles.
- **Jilbabs & Khimar:** Saudi Jilbabs and Khimar.
- **Niqabs:** Saudi and simple niqabs.
- **Hijabs & Stoles:** georgette, lawn/cotton, silk, and jersey.
- **Prayer Wear:** one-piece prayer abayas, two-piece prayer sets, travel prayer sets, and prayer chadars.
- **Accessories:** hijab magnets, pins, and ring counters.

Saudi Jilbab listings use length options from 52 to 60 inches. Khimars and many accessories use free size. Product photos are stored in `public/images/` and referenced by their `/images/...` URL.

## Getting started

### Requirements

- Node.js and npm

### Install and run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

### Check and build

```bash
npm run lint
npm run build
npm run preview
```

`npm run preview` serves the production build locally after running `npm run build`.

## Technology

- React 19
- Vite
- React Router
- Lucide React icons
- Plain CSS

## Project structure

```text
public/
  images/                Product and storefront images
src/
  components/            Navigation, product cards, cart drawer, and shared UI
  context/               Shopping cart state
  data/                  Product records and catalog taxonomy
  pages/                 Shop, product detail, and checkout pages
  App.jsx                Routes and application layout
  index.css              Global styles
  App.css                Application styles
```

## Routes

- `/` — home page and featured collections
- `/category/:categoryId` — product category
- `/search?q=...` — catalog search results
- `/product/:slug` — product details
- `/checkout` — checkout demo

## Catalog data and checkout limitations

Products, prices, variants, and stock are currently static frontend data; there is no product database or order-management backend configured. Recently added jilbab and khimar prices and quantities are draft catalog values and should be confirmed before selling.

Checkout is a demonstration only. It does not submit orders to a server or process card payments through a payment provider. The client-side SHA-256 value shown in the demo is not payment encryption or a replacement for a PCI-compliant payment gateway. Connect a secure backend and payment provider before accepting real orders or card details.

## Deployment

The storefront is deployed on Vercel. `vercel.json` sets a one-day browser cache for `/images/` and allows stale images to be served while the cache refreshes. For other static hosts, deploy the production output from `dist/` after running `npm run build`, and configure an equivalent cache policy for product images.