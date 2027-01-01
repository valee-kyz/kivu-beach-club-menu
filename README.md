# Aston Beach Club — QR Menu & Ordering

Mobile-first QR menu and ordering web app for **Aston Beach Club** (Food & Drinks • Inside Nautica Beach Resort, Lekki).

Built with React 19, TypeScript, Tailwind CSS v4, Framer Motion and Vite.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build (dist/)
npm run preview  # preview the production build
npm run lint     # oxlint
```

Open the app with a table number in the URL:

```
http://localhost:5173/?table=12
```

If `?table=` is missing, the header shows **Table 12**. `?table=7` becomes `Table 7`; a value that already starts with "Table" is kept as written.

Guests can also change their table in the app: tap the table pill in the header, then pick any table from 1 to 100 (or search by number). The choice updates the header, the order summary, the WhatsApp message, and the `?table=` value in the URL.

## Food photos

Club photos are in `public/images/` for six items. Three items (Omelette & Sausage, Peach & Passion, Frozen Mint Lemonade) have no photo yet and show a drawn illustration. Add real photos for any item using these exact names:

| Item | File |
| --- | --- |
| English Breakfast | `public/images/english-breakfast.jpg` |
| Yam & Eggs | `public/images/yam-and-eggs.jpg` |
| Omelette & Sausage | `public/images/omelette-and-sausage.jpg` |
| Atlantic Shrimp Salad | `public/images/atlantic-shrimp-salad.jpg` |
| Passion Sunrise | `public/images/passion-sunrise.jpg` |
| Peach & Passion | `public/images/peach-and-passion.jpg` |
| Frozen Mint Lemonade | `public/images/frozen-mint-lemonade.jpg` |
| Virgin Colada | `public/images/virgin-colada.jpg` |
| CHAPMAN | `public/images/chapman.jpg` |

If a photo file is missing, the card shows a drawn gradient illustration instead. No broken image icon appears.

## Add real 3D models (.glb)

1. Put your model in `public/models/`, for example `public/models/chapman.glb`.
2. In `src/data/menu.ts`, set the item's `modelUrl` to `/models/chapman.glb`.

When `modelUrl` is empty (the default), the item uses the built-in 360° turntable stage: the item's real photo sits on a circular platter, drag to tilt and rotate it (with a subtle parallax shift and moving light sheen), use − / + to zoom, and tap reset to return to the resting view. If the photo is missing, the stage shows a neutral dark placeholder. When `modelUrl` is set, the modal loads Google's `<model-viewer>` with `camera-controls`, `auto-rotate` and `shadow-intensity="1"`. If the model or script fails to load, the stage falls back to the turntable automatically.

Items with `has3D: true`: English Breakfast, Yam & Eggs, Atlantic Shrimp Salad, Passion Sunrise, Virgin Colada, CHAPMAN.

## Change the WhatsApp number

Open `src/data/menu.ts` and edit the single constant at the top:

```ts
export const RESTAURANT_WHATSAPP = '2348000000000'
```

Use digits only, with the country code, no `+` or spaces. Orders open `https://wa.me/<number>?text=...` with the table number, every item (quantity, option, notes), subtotal, 7.5% VAT and estimated total.

## Menu data & prices

All items, prices (NGN), descriptions, options and sections live in `src/data/menu.ts`. VAT is 7.5% (`VAT_RATE`) and is shown in the item sheet, the sticky cart bar and the cart drawer. The final bill is confirmed by the club on WhatsApp.

## Project structure

```
src/
  App.tsx                         app shell, filters, cart state, toast
  data/menu.ts                    menu items, WhatsApp number, VAT rate, table default
  lib/order.ts                    cart lines, VAT totals, Naira format, WhatsApp message
  lib/hooks.ts                    scroll lock, Escape key, model-viewer loader
  components/
    Header.tsx                    brand header, table badge, wave divider
    FilterBar.tsx                 Food / Drinks / All tabs, search, section dropdown
    MenuCard.tsx                  card with photo, 3D View badge, price, + Add
    ItemImage.tsx                 photo with drawn fallback
    Item3DModal.tsx               bottom-sheet item modal (options, qty, notes, add)
    TurntableStage.tsx            built-in photo turntable stage (drag, zoom, reset)
    TurntableIllustrations.tsx    drawn SVG art used on cards when a photo is missing
    CartBar.tsx                   sticky bottom cart bar
    CartDrawer.tsx                slide-up cart with VAT breakdown and WhatsApp send
  types/model-viewer.d.ts         JSX typing for <model-viewer>
```
