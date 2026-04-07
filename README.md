# QR Café — MVP demo

Mobile-first demo: scan a QR code (or open the menu), add items to the cart, then complete a **demo payment** (no real charge). No login and no backend — menu and cart live in the browser for this MVP.

## Run locally

This project uses [Bun](https://bun.sh):

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo flow

| Step | Route | What to do |
|------|--------|------------|
| 1 | `/` | The QR points to `{origin}/menu`. Use **Open menu**, **Go to cart**, or **Download PNG** / **Download SVG** to save the QR for printing. To scan from a phone, use your machine’s **LAN URL** (same Wi‑Fi) so the code resolves on the device. |
| 2 | `/menu` | Browse items (with category labels and illustrations). Adjust quantities; a **sticky bar** at the bottom shows **Total** and **Pay now** (goes to checkout). You can also use **Cart** in the header. |
| 3 | `/checkout` | Review lines and totals, then **Pay (demo)**. |
| 4 | `/order/success` | Confirmation with order id and line items. The last order is kept in `sessionStorage` so a refresh still shows it. |

## Features (this build)

- **QR**: Generated on the home page; optional **PNG** or **SVG** download for signage or testing.
- **Menu**: Mock catalog grouped by category; **Pay now** + running **total** on a fixed bottom bar when you have items in the cart.
- **Checkout**: Demo-only payment that clears the cart and routes to success.

## Scripts

- `bun dev` — development server
- `bun run build` — production build
- `bun run start` — run production server
- `bun run lint` — Biome check
- `bun run format` — Biome format

## Stack

- [Next.js](https://nextjs.org) (App Router)
- [Tailwind CSS](https://tailwindcss.com) v4 + shadcn-style tokens
- [react-qr-code](https://github.com/rosskhanas/react-qr-code) for QR rendering on the home page

## Next steps (real café pilot)

Persist orders (e.g. Supabase or Firebase), **Stripe Checkout** for real payments, and a **staff dashboard** with realtime order status (new / preparing / done).
