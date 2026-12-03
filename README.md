# FORME

A React storefront demo with a bundled, curated demo catalog, persistent local carts, validated simulated checkout and purchase-time order snapshots. Built with Next.js App Router, React 19, TypeScript, TanStack Query, Tailwind CSS, Formik and Yup.

**Status:** ready for local portfolio presentation. GitHub and Vercel publication are prepared, but no public deployment has been created or verified.

## Run locally

Use Node.js **24.x** (verified with 24.19.0) and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The optional public API URL defaults to `/catalog`; `.env.example` documents it. A replacement catalog host must serve `products.json` (a product array) and `categories.json` (a string array), and allow browser CORS requests if hosted on another origin. Never put secrets into a `NEXT_PUBLIC_` variable.

## Visual direction

A black-and-white interface with an editorial homepage, white navigation, neutral product surfaces, fine borders and restrained controls. Product photography keeps its original colors; errors retain a red semantic accent.

## Curated catalog

Six fictional pieces across Clothing, Bags and Accessories, with stable `forme-*` IDs, USD demo prices, concise descriptions and locally served photography. Edit `public/catalog/products.json` and `categories.json` together. Details resolve IDs from the catalog; no catalog backend is required. Unknown IDs show an error. See [PHOTO_CREDITS.md](PHOTO_CREDITS.md) for image sources and usage context.

Existing carts and order snapshots are preserved across the rebrand. Older saved products keep their original names and prices; new IDs prevent accidental merging with the former catalog.

## Features

- Product details, debounced search, category filtering and price/name sorting
- Per-demo-user cart persistence and quantity/removal controls
- Shipping validation with associated inline errors
- Simulated checkout with save failure/retry handling and duplicate-click protection
- Local order history preserving purchase-time prices and shipping snapshots
- Responsive layouts, skip navigation and keyboard-operated menus

## Demo account and boundaries

Use `demo@forme.example` / `Ahmed@12345`. These are public demonstration credentials, not secrets. Login is client-side convenience, not server authorization. Use fictional shipping details. No money is charged, no card details are collected and nothing is shipped.

Cart, session and orders are stored in this browser and origin. Clearing site data removes them. Storage denial/quota can prevent saving. Invalid cart/order data shows an error; clearing this site's storage resets it. There is no cross-device synchronization or cross-tab transaction lock. After a successful save with a failed cart clear, a warning tells the user not to resubmit; revisiting checkout can still submit retained items again.

## Architecture and engineering decisions

- `src/app`: App Router entries, layouts and providers
- `src/views`: screen implementations
- `src/features`: product/auth/cart/checkout/order APIs, hooks, types and business logic
- `src/components/shared`: reusable controls and navigation
- `src/services`: query keys and cache configuration
- `src/api`: Axios client

Catalog JSON is fetched over HTTP and cached with TanStack Query. Carts/orders are locally owned demo data, with no fake remote cart writes. Storage writes precede cache publication. Checkout locks synchronously, saves the order before clearing the cart and resets for retry when saving fails. Orders read stored snapshots rather than replacing old prices with current catalog data.

Context owns demo identity, Formik/Yup own form state and validation, and small feature hooks expose cart operations. Client-side filtering fits the small catalog. Images use intrinsic sizes and lazy loading with `next/image` in unoptimized mode; no compression or measured speed improvement is claimed.

## Tests and production verification

```sh
npm run typecheck
npm run lint -- --no-cache
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run test:release
npm audit
npm audit --omit=dev
npm start
```

- `npm test`: **13 module regression tests** for persistence, cart changes, snapshots, checkout failure/retry/concurrency, redirects and API validation/errors.
- `npm run test:e2e`: **4 deterministic Chromium tests**, with catalog fixtures and isolated browser mocks. The order-save failure is injected into the test browser's Storage API, with no application flag or UI switch.
- `npm run test:release`: those four tests plus **1 bundled-catalog release test**, including 21 current screenshots (7 screens at 375/768/1440px), overflow checks and a shopping journey against the shipped JSON and local images. No external catalog service is required.

Browser commands start and stop an isolated production server on port 3100 (override with `PLAYWRIGHT_PORT` if occupied) and require a successful build first. Tests use fictional data in fresh browser contexts. Generated traces/reports are ignored. `npm run test:release` refreshes `screenshots/release`; review image changes before committing them.

The November 19 verification passed typecheck, lint, 12 module tests, all 5 browser checks and the production build. Both dependency audits returned **zero findings**. See [QA.md](QA.md) for evidence and test boundaries.

## Current screenshots

Captured from the monochrome production build on November 22, including the final color/focus styling. These show the shipped FORME demo catalog and locally served stock photographs.

![Desktop homepage](screenshots/release/home-1440.jpg)

| Catalog | Product details |
|---|---|
| ![Catalog](screenshots/release/products-768.jpg) | ![Details](screenshots/release/details-768.jpg) |

| Cart | Checkout |
|---|---|
| ![Cart](screenshots/release/cart-768.jpg) | ![Checkout](screenshots/release/checkout-768.jpg) |

| Orders | Mobile |
|---|---|
| ![Orders](screenshots/release/orders-768.jpg) | ![Mobile homepage](screenshots/release/home-375.jpg) |

## Security and deployment

See [SECURITY.md](SECURITY.md) for the scope of the clean audits, the historical withdrawn picomatch advisory, and application security boundaries. A clean dependency audit is not a security guarantee. This app is not appropriate for real customer orders or credentials without a backend and server authorization.

[DEPLOYMENT.md](DEPLOYMENT.md) contains the exact GitHub commands, Vercel settings, optional environment variable and post-deployment checks. Use Vercel's Next.js preset, Node 24.x and `npm run build`; no custom rewrite or static export is needed. Publication requires explicit approval. No deployment URL is invented here.

[PORTFOLIO.md](PORTFOLIO.md) provides the project description, three CV bullets and five interview talking points. [FINAL_REVIEW.md](FINAL_REVIEW.md) records the release verdict and weighted score. No WCAG compliance, cross-browser coverage, Lighthouse score or business impact is claimed.
