# QR Café — MVP demo

Mobile-first demo: scan a QR code (or open the menu), add items to the cart, then use **Pay (demo)** for a fake successful payment. No login, no backend — menu and cart are local to the browser session.

## Run locally

Install dependencies and start the dev server (this project uses [Bun](https://bun.sh)):

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo flow

| Step | Route | What to do |
|------|--------|------------|
| 1 | `/` | QR encodes `{origin}/menu`. Use **Open menu** or scan with a phone on the same network (use your machine’s LAN URL for the QR to work from another device). |
| 2 | `/menu` | Add items; open **Cart** when ready. |
| 3 | `/checkout` | Review lines, then **Pay (demo)**. |
| 4 | `/order/success` | Confirmation with order id and totals (also survives refresh via `sessionStorage`). |

## Scripts

- `bun dev` — development server
- `bun run build` — production build
- `bun run start` — run production server
- `bun run lint` — Biome check
- `bun run format` — Biome format

## Stack

- [Next.js](https://nextjs.org) (App Router)
- [Tailwind CSS](https://tailwindcss.com) v4 + shadcn-style tokens
- [react-qr-code](https://github.com/rosskhanas/react-qr-code) for the QR on the home page

Next steps for a real café pilot: Supabase/Firebase for orders, Stripe Checkout, and a staff dashboard with realtime status updates.
