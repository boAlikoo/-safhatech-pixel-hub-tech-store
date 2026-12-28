# PIXEL HUB — Smart Product Catalog demo

PIXEL HUB is a fictional computer and tech accessories store in Hamra, Beirut, and Safhatech's fourth Smart Product Catalog design (after Tarek Cell, NOURA Living and THREADS). It uses the Smart Product Catalog master's data structure and shopping logic with its own bright look: electric blue, vibrant purple, neon mint and bright orange on soft white, Unbounded headlines and a "pixel block" motif. The store, products, prices and stock are demonstration content. The layout and data suit any real computer shop: gaming PCs, laptops, components, monitors, peripherals, networking and accessories.

## Run locally

Use Node.js 22 LTS or newer from this folder.

```sh
npm ci
npm run dev
```

Before handover, run `npm run validate`, `npm test` and `npm run lint`. `npm run build` validates the data and builds into `dist/`. Use `npm run preview` to review that build.

## What it includes

- English and Arabic with right-to-left layout, and USD or LBP prices using the configured rate.
- Header: a navy store strip with the location, open or closed status, language, currency and contact link, then the logo, a wide search field, favorites and a cart button showing the item count and subtotal. On desktop a category row sits under the header. On phones a menu dialog lists the categories.
- Homepage: an asymmetric hero with the setup photo, colored pixel blocks and a featured-product card, "Shop by category" tiles (icon, product count and a product photo, tinted in rotating accent colors), "Top picks" (a large spotlight plus cards for products marked `featured`), "Deals of the week" (products whose `originalPrice` is higher than the price), store information built only from the configured data, the full catalog, and a closing call to action.
- Catalog: category buttons with icons, search, brand, price, availability and storage filters, sorting, removable filter chips, "Show more products", grid or list view, and a filter dialog on small screens.
- Product cards: brand, name, two quick specs from the product's highlights, price (with "From" when options change the price), sale and stock labels, and "Add to cart" or "Choose options".
- Product pages: photo gallery, highlight chips, storage, capacity, colour, layout or size choices with their own price and availability, quantity, "Add to cart", "Order this on WhatsApp", favorites, sharing, a specifications table, the overview and "Pairs well with" (related products).
- Favorites and a cart saved in the browser. The cart prepares a WhatsApp order listing each product, its options, quantity and price, the estimated total and an optional note. In demo mode it shows a copyable preview and sends nothing.

There is no checkout, payment, customer accounts, reviews or newsletter. The store confirms stock, warranty and the final total on WhatsApp.

## How it works

- `src/data/` holds all editable content: business details and hours, hero, categories, brands, products, settings and theme colors. `src/locales/` holds the English and Arabic interface text.
- The JSON files follow the Smart Product Catalog master's schema exactly, with no extra fields. `scripts/validate.js`, `src/utils/`, `src/App.jsx`, `src/main.jsx`, `src/components/Common.jsx`, `src/components/InquiryPanels.jsx` and the tests are the master's, unchanged.
- PIXEL HUB's own presentation lives in `src/components/SiteLayout.jsx`, `src/components/ProductCard.jsx`, `src/pages/Catalog.jsx`, the layout parts of `src/pages/ProductDetails.jsx`, and `src/index.css`.
- The homepage sections reuse product data, so they need no extra fields. A category tile shows the first featured product in its category, otherwise its first product. "Top picks" shows up to seven featured products in `products.json` order: the first one is the large spotlight, and the second one is also the hero card.
- The store information row is built from `business.json` (address, `delivery`, `warranty`) and the settings. A field set to `null` is simply left out, so the page never promises something the store has not configured.
- Category icons come from the `icons` list at the top of `src/pages/Catalog.jsx` (Lucide icon names). The Customization Studio reads the same list.
- Routes: the catalog is at `/` (category and search in the URL, for example `/?category=monitors`), and each product is at `/products/:slug`.
- Browser storage uses the key `safhatech:pixel-hub:catalog:v1`. Only language, currency, favorites and cart IDs are saved.

## Stack

React, React DOM and React Router, built with Vite. Tailwind CSS supplies base styles, and Lucide React supplies icons. Fonts are self-hosted in `public/fonts/` (SIL Open Font License, licence files included): Unbounded (headlines), Manrope (text), Rubik (Arabic headlines) and IBM Plex Sans Arabic (Arabic text).

## Deploy

When you're approved to deploy, use this folder as the project root: install with `npm ci`, build with `npm run build`, and publish `dist/`. The included `vercel.json` rewrites product URLs to the app. On other static hosts, add the same fallback. No environment variables are needed.

## Photography

The photos are from Pexels under the [Pexels License](https://www.pexels.com/license/). They were cropped to squares (the hero to 4:5) and converted to WebP. Each photo matches the type of product it illustrates, and many show the named brand or model, but they are stock photos rather than photos of PIXEL HUB's stock, and some details (exact model, colour or configuration) may differ. For a real store, replace them with the client's own product photos.

| File | Photo |
| --- | --- |
| `hero/workspace.webp` | [pexels.com/photo/21325131](https://www.pexels.com/photo/21325131/) |
| `products/acer-combo.webp` | [pexels.com/photo/20510017](https://www.pexels.com/photo/20510017/) |
| `products/acer-combo-2.webp` | [pexels.com/photo/20510029](https://www.pexels.com/photo/20510029/) |
| `products/airpods-max.webp` | [pexels.com/photo/8038334](https://www.pexels.com/photo/8038334/) |
| `products/airpods-max-2.webp` | [pexels.com/photo/8038331](https://www.pexels.com/photo/8038331/) |
| `products/airpods-max-3.webp` | [pexels.com/photo/8038332](https://www.pexels.com/photo/8038332/) |
| `products/aorus-board.webp` | [pexels.com/photo/33402765](https://www.pexels.com/photo/33402765/) |
| `products/astro-a50.webp` | [pexels.com/photo/28993059](https://www.pexels.com/photo/28993059/) |
| `products/azza-psu.webp` | [pexels.com/photo/33402763](https://www.pexels.com/photo/33402763/) |
| `products/desk-mat.webp` | [pexels.com/photo/9128854](https://www.pexels.com/photo/9128854/) |
| `products/desk-mat-2.webp` | [pexels.com/photo/9128851](https://www.pexels.com/photo/9128851/) |
| `products/dxracer.webp` | [pexels.com/photo/13871156](https://www.pexels.com/photo/13871156/) |
| `products/dxracer-2.webp` | [pexels.com/photo/13871154](https://www.pexels.com/photo/13871154/) |
| `products/gaming-pc.webp` | [pexels.com/photo/32973378](https://www.pexels.com/photo/32973378/) |
| `products/lg-monitor.webp` | [pexels.com/photo/31726763](https://www.pexels.com/photo/31726763/) |
| `products/macbook.webp` | [pexels.com/photo/8534385](https://www.pexels.com/photo/8534385/) |
| `products/macbook-2.webp` | [pexels.com/photo/8534383](https://www.pexels.com/photo/8534383/) |
| `products/mini-pc.webp` | [pexels.com/photo/36065602](https://www.pexels.com/photo/36065602/) |
| `products/mini-pc-2.webp` | [pexels.com/photo/36065601](https://www.pexels.com/photo/36065601/) |
| `products/msi-headset.webp` | [pexels.com/photo/6956288](https://www.pexels.com/photo/6956288/) |
| `products/msi-keyboard.webp` | [pexels.com/photo/6956289](https://www.pexels.com/photo/6956289/) |
| `products/msi-mouse.webp` | [pexels.com/photo/6956290](https://www.pexels.com/photo/6956290/) |
| `products/msi-mouse-2.webp` | [pexels.com/photo/6956291](https://www.pexels.com/photo/6956291/) |
| `products/odyssey.webp` | [pexels.com/photo/18966469](https://www.pexels.com/photo/18966469/) |
| `products/pebble-combo.webp` | [pexels.com/photo/29996972](https://www.pexels.com/photo/29996972/) |
| `products/pebble-mouse.webp` | [pexels.com/photo/7172700](https://www.pexels.com/photo/7172700/) |
| `products/pebble-mouse-2.webp` | [pexels.com/photo/7172699](https://www.pexels.com/photo/7172699/) |
| `products/pebble-mouse-3.webp` | [pexels.com/photo/7172697](https://www.pexels.com/photo/7172697/) |
| `products/predator.webp` | [pexels.com/photo/19012049](https://www.pexels.com/photo/19012049/) |
| `products/rtx-5080.webp` | [pexels.com/photo/35569901](https://www.pexels.com/photo/35569901/) |
| `products/rtx-5080-2.webp` | [pexels.com/photo/35569905](https://www.pexels.com/photo/35569905/) |
| `products/rtx-5080-3.webp` | [pexels.com/photo/35569900](https://www.pexels.com/photo/35569900/) |
| `products/sandisk-ssd.webp` | [pexels.com/photo/13595078](https://www.pexels.com/photo/13595078/) |
| `products/sandisk-ssd-2.webp` | [pexels.com/photo/4633278](https://www.pexels.com/photo/4633278/) |
| `products/sandisk-ssd-3.webp` | [pexels.com/photo/13595069](https://www.pexels.com/photo/13595069/) |
| `products/streamcam.webp` | [pexels.com/photo/7172701](https://www.pexels.com/photo/7172701/) |
| `products/strix-aio.webp` | [pexels.com/photo/33402762](https://www.pexels.com/photo/33402762/) |
| `products/tenda-router.webp` | [pexels.com/photo/4218546](https://www.pexels.com/photo/4218546/) |
| `products/usb-c-hub.webp` | [pexels.com/photo/4195404](https://www.pexels.com/photo/4195404/) |
| `products/usb-c-hub-2.webp` | [pexels.com/photo/4195402](https://www.pexels.com/photo/4195402/) |
| `products/vengeance-ram.webp` | [pexels.com/photo/37113175](https://www.pexels.com/photo/37113175/) |
| `products/xiaomi-router.webp` | [pexels.com/photo/28348054](https://www.pexels.com/photo/28348054/) |
| `products/xiaomi-router-2.webp` | [pexels.com/photo/29711663](https://www.pexels.com/photo/29711663/) |

The logo `images/branding/mark.svg` was made for this demo. Design-review screenshots are in `../Design-References/` and are not part of the app.
