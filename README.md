# Kiddo SDUI Homepage

Server-driven UI homepage for a kids quick-commerce app. A JSON payload defines blocks, themes, and campaigns; the app renders them at runtime without rebuilding.

Built for the Kiddo internship assignment.

## Quick start

```bash
npm install
npm start
```

Run on **Expo Go (SDK 54)**. Use the same Wi‑Fi on phone and laptop, then scan the QR code from the terminal.

## Features

- **SDUI engine** — 31-block mock payload, hash-map component registry, unknown types dropped safely
- **Performance** — single vertical FlashList; cart updates isolated per product (Zustand)
- **Campaigns** — Back to School, Summer Playhouse, Mystery Carnival (theme + blocks + overlays)
- **Actions** — central `handleAction()` for cart, coupons, booking, deep links
- **UI** — product cards, floating nav, cart tab, profile with dark mode

## Block types

| Type | Purpose |
|------|---------|
| `BANNER_HERO` | Marketing banners |
| `PRODUCT_GRID_2X2` | Product grid |
| `DYNAMIC_COLLECTION` | Horizontal product carousel |
| `LUNCHBOX_ROW` | Back to School campaign |
| `EVENT_BOOKING_ROW` | Summer campaign |
| `MYSTERY_COUPON_ROW` | Carnival campaign |

## Try it

1. Scroll the home feed and tap **ADD** on products
2. Switch campaigns from the chips in the header (Home / School / Summer / Carnival)
3. Open **Cart** in the bottom tab — badge shows item count
4. **Profile** tab — toggle dark mode

Overlays are decorative only (`pointerEvents="none"`).

## Project structure

```
src/
├── data/              Mock JSON + campaign configs
├── registry/          ComponentRegistry, BlockRenderer
├── components/        Blocks, cart, navigation, overlays
├── actions/           Action dispatcher
├── store/             Cart + theme preference
├── campaigns/         Runtime payload merge
├── theme/             ThemeProvider, tokens
└── screens/           Home, profile
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run typecheck` | TypeScript check |

## Stack

Expo 54 · TypeScript (strict) · FlashList · Zustand · Lottie · expo-image · Reanimated

## Notes

- Checkout, booking, and coupons use alerts only (no backend)
- `DEEP_LINK` logs to console in development
- Regenerate JSON: `npx tsx scripts/generate-payload.ts`

## License

MIT — see [LICENSE](LICENSE).
