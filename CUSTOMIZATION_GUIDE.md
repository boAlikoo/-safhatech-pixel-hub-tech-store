# Customize PIXEL HUB

Copy this `Source-Code/` folder for each client, leaving out `node_modules`, `dist` and any Git metadata. Keep each client's repository and deployment independent. Paths below are relative to the copied folder.

The content follows the Smart Product Catalog master's schema, so the same JSON fields work in every catalog design. The Safhatech Customization Studio detects this design as `demo-pixel-hub` and can edit all of these files.

| Edit | Purpose |
| --- | --- |
| `src/data/business.json` | Name, stable client ID, logo, hours, contacts, demo mode, page title and description, delivery and warranty text |
| `src/data/hero.json` | Homepage headline, description and hero photo |
| `src/data/theme.json` | Colors |
| `src/data/categories.json`, `brands.json`, `products.json` | Categories, brands and products |
| `src/data/settings.json` | Default language and currency, LBP rate, page size and feature switches |
| `src/locales/en.json`, `ar.json` | Interface text, such as section titles, buttons and order wording. Keep the same keys in both files |
| `public/images/`, `public/fonts/`, `index.html` | Photos, logo, favicon, fonts and page metadata |

Keep `src/utils/`, `scripts/validate.js`, `src/components/Common.jsx`, `src/components/InquiryPanels.jsx`, `src/App.jsx` and `src/main.jsx` as they are. They are the shared catalog behavior.

## 1. Run it

```sh
npm ci
npm run dev
```

Open the address Vite prints (usually `http://localhost:5173`).

## 2. Business details, contact and hours

```json
{
  "id": "pixel-hub",
  "name": { "en": "PIXEL HUB", "ar": "بيكسل هَب" },
  "location": { "en": "Hamra, Beirut", "ar": "الحمرا، بيروت" },
  "logo": "/images/branding/mark.svg",
  "demo": true,
  "timezone": "Asia/Beirut",
  "hours": [[], [{ "opens": "10:00", "closes": "20:00" }], "… one list per day …"],
  "contact": { "phone": "", "whatsapp": "", "instagram": "", "maps": "", "email": "" },
  "delivery": { "en": "Ask about delivery to your area on WhatsApp", "ar": "…" },
  "warranty": { "en": "Warranty terms are confirmed for each product before you order", "ar": "…" }
}
```

- **Client ID:** use a unique, stable lowercase ID. It names the browser storage (`safhatech:<id>:catalog:v1`), so changing it clears visitors' saved favorites and cart.
- **Name:** shown next to the logo in the header and footer. Short names suit this design best.
- **Hours:** days run from Sunday (index 0) to Saturday (index 6). An empty list means closed. Use 24-hour times, and `24:00` for midnight. The open or closed status uses `timezone`.
- **Demo mode:** keep `demo: true` for portfolio copies. Contacts stay hidden and the order only shows a copyable preview.
- **Live store:** set `demo` to `false` and enter verified contacts. WhatsApp and phone are international digits without `+`, for example `9617XXXXXXX`. Instagram and Maps take HTTPS links to those services. With a WhatsApp number, "Order on WhatsApp" opens `wa.me` with the order filled in.
- **Delivery and warranty:** the demo text deliberately promises nothing. Replace it with the client's confirmed terms (for example the real warranty period per brand), or set the field to `null` to hide it. The same text feeds the store information row on the homepage, the product pages and the footer.

## 3. Hero, colors, logo, fonts and metadata

`hero.json` holds the headline, description and hero photo. When the headline has two sentences, the second is shown in a blue-to-purple gradient. With one sentence, the last word is highlighted. Use a portrait photo of about 1100 × 1375 px (4:5).

`theme.json` uses only the master's keys:

| Key | PIXEL HUB value | Used for |
| --- | --- | --- |
| `primary` | `#3478F6` electric blue | Main buttons, cart, prices, icons |
| `primaryDark` | `#1F5BD6` | Button hover and edges |
| `ink` | `#18213B` deep navy | Text, store strip, closing call to action |
| `canvas` | `#F7F9FF` soft white | Page background |
| `surface` | `#FFFFFF` | Cards, inputs, Top picks band |
| `line` | `#DDE3F1` | Dividers and borders |
| `muted`, `footer`, `success`, `warning`, `danger` | | Secondary text, footer, availability colors |

The purple (`#8657F5`), neon mint (`#72E8C1`) and orange (`#FF8956`) accents, and their light tints, are design colors in the `:root` block of `src/index.css`. Change them there if a client's brand needs different accents.

The logo is `public/images/branding/mark.svg`, also used as the favicon. The fonts are self-hosted in `public/fonts/` and declared in `public/fonts/site-fonts.css`. `src/index.css` names them in `--display` and `--ui`. Update the title, description and `og:image` in `index.html` when publishing, using the deployed site's full HTTPS image URL for social previews.

## 4. Categories, brands and products

Each category gets a tinted homepage tile with its icon, product count and a photo of the first featured product in that category (otherwise its first product). It also appears in the category buttons, the header row and the footer. The first category gets the large tile on desktop.

```json
{ "id": "networking", "name": { "en": "Networking", "ar": "الشبكات" }, "icon": "Router" }
```

`icon` must be one of the Lucide icon names in the `icons` list at the top of `src/pages/Catalog.jsx`: `Cable`, `Cpu`, `Gamepad2`, `HardDrive`, `Headphones`, `Keyboard`, `Laptop`, `Monitor`, `Mouse`, `Router`, `Smartphone`, `Speaker`, `Usb` and `Webcam`. To offer another icon, import it from `lucide-react` and add it to that list. The Studio offers the same list.

Brands use `brands.json`:

```json
{ "id": "acer", "name": { "en": "Acer", "ar": "أيسر" } }
```

To add a product, first add its photos to `public/images/products/`. Use square WebP images of 1000 × 1000 px, about 100 KB each. The second photo shows when a shopper hovers over the card. Then add the product to `products.json`:

```json
{
  "id": "tenda-f3-n300-router",
  "slug": "tenda-f3-n300-router",
  "categoryId": "networking",
  "brandId": "tenda",
  "name": { "en": "Tenda F3 N300 Wi-Fi Router", "ar": "راوتر Tenda F3 N300" },
  "summary": { "en": "2.4 GHz · 3 antennas · Easy setup", "ar": "…" },
  "description": { "en": "An affordable 300 Mbps router…", "ar": "…" },
  "price": 19,
  "availability": "in-stock",
  "featured": false,
  "arrivalDate": "2026-10-05",
  "images": ["/images/products/tenda-router.webp"],
  "specifications": [{ "label": { "en": "Wi-Fi", "ar": "الواي فاي" }, "value": { "en": "N300, 2.4 GHz", "ar": "…" } }],
  "highlights": [{ "en": "Budget home Wi-Fi", "ar": "واي فاي اقتصادي للمنزل", "icon": "Sparkles" }],
  "relatedIds": ["xiaomi-router-ac1200", "pixel-hub-usb-c-hub"]
}
```

- **Prices:** USD amounts with up to two decimals. Use `price: null` for "Ask for price".
- **Sale:** a product appears in "Deals of the week" automatically while `originalPrice` is higher than its price. Remove `originalPrice` to end the deal.
- **Top picks:** `featured: true` places a product in Top picks (the first seven, in file order). The first featured product is the large spotlight, and the second is also the hero card. Featured products come first in the default sort.
- **Availability:** one of `in-stock`, `limited`, `pre-order` or `out-of-stock`.
- **Arrival dates:** these order "New arrivals".
- **Specifications:** shown in the specifications table, for example processor, memory, ports and dimensions. Only list specifications the client has confirmed.
- **Highlights:** short selling points. The first two also appear on the product card. `icon` must be one of `BatteryCharging`, `Camera`, `Cpu`, `Headphones`, `Monitor` or `Sparkles` (the validator checks this).
- **Related products:** `relatedIds` fill "Pairs well with". When removing a product, also remove its ID from other products' `relatedIds`.

## 5. Storage, colours and other options

Add `options` and `variants` when a shopper must choose. Each variant is one complete combination with its own full price and availability. Put the cheapest available combination first, so cards can show "From" with that price. Options with a `swatch` show as colour squares, and the others show as buttons with their price.

```json
"options": [
  { "id": "storage", "label": { "en": "Storage", "ar": "التخزين" }, "values": [
    { "id": "1tb", "label": { "en": "1 TB", "ar": "1 تيرابايت" } },
    { "id": "2tb", "label": { "en": "2 TB", "ar": "2 تيرابايت" } }
  ] }
],
"variants": [
  { "id": "1tb", "options": { "storage": "1tb" }, "price": 1749, "availability": "in-stock" },
  { "id": "2tb", "options": { "storage": "2tb" }, "price": 1829, "availability": "limited" }
]
```

- An option with the ID `storage` and values such as `512gb`, `1tb` or `2tb` also feeds the Storage filter in the catalog.
- A combination that is missing from `variants`, or is `out-of-stock`, shows as unavailable.
- Set a variant's `image` only when the photo shows that exact colour or model. Otherwise the page marks the shown photo as a reference photo.
- Keep variant IDs stable, because saved carts refer to them.
- Product cards with options show "Choose options" and open the details page. Products without options can be added straight from the card.

## 6. Ordering on WhatsApp

The cart lists each product with its options, quantity and price, the estimated total and an optional note. "Order on WhatsApp" builds the message from the locale keys `inquiryGreeting`, `subtotal` and `note`. In demo mode, or without a WhatsApp number, it shows a copyable preview with a notice and sends nothing. Turn off `demo` only with the client's verified number.

## 7. Currency and features

```json
{ "exchangeRate": 89500, "defaultCurrency": "USD", "defaultLanguage": "en", "pageSize": 12,
  "features": { "favorites": true, "offers": true, "inquiry": true } }
```

The exchange rate is the client's LBP per USD. Turn a feature off with `false` to hide favorites, the "Deals of the week" section, or the cart and order buttons.

## 8. Photos

Use photos the client owns or is licensed to use, and keep each one matched to the product it illustrates (same type, and ideally the same brand and model). Don't reuse one photo for unrelated products. The demo's Pexels photos are listed in `README.md`. Replace them for a real store.

## 9. Using the Customization Studio

The Studio detects this design as `demo-pixel-hub` and shows nine sections: business, hero, theme, categories, brands, products, settings, and the English and Arabic text. It saves a backup before every save, which you can restore, and runs the same validator before building. Its validation keeps warning while `demo` is `true`, which is expected for portfolio copies.

## 10. Validate and build

```sh
npm run validate
npm test
npm run lint
npm run build
npm run preview
```

The validator checks IDs, references, prices, dates, image paths, translations, hours, contacts and variant combinations, and `npm run build` will not build while it reports an error. In the preview, check:

- the homepage, catalog and a product page in English and Arabic
- USD and LBP prices
- choosing options, adding to the cart, changing quantities and the order preview
- a phone-width layout
