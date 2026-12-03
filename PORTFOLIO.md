# FORME

## Project description

FORME is a React and Next.js storefront demo built with TypeScript. It combines a bundled, curated demo catalog with searchable, filterable browsing, browser-persisted carts, validated simulated checkout and purchase-time order snapshots. Its engineering focus is predictable state ownership, useful error feedback and verifiable failure recovery. The project includes unit/module tests and Chromium browser tests, with layouts reviewed at mobile, tablet and desktop widths. It does not process payments or provide production authentication.

## Three CV bullets

- Built a React/Next.js storefront with TypeScript, TanStack Query, catalog search/filter/sort and per-user browser-persisted carts and order snapshots.
- Implemented validated simulated checkout with synchronous duplicate-submission protection, save-before-clear ordering and recoverable persistence failures; verified failure/retry behavior in Chromium.
- Added 12 module regression tests and five browser release checks, including a bundled-catalog journey and responsive checks at 375, 768 and 1440px; prepared documented GitHub and Vercel release steps.

## Five interview talking points

1. **State ownership:** why asynchronously fetched catalog caching is separate from locally owned carts/orders, and the tradeoff of using Query's cache for both.
2. **Checkout correctness:** why disabling a button is insufficient, why the guard locks synchronously, and why an order must save before clearing the cart.
3. **Snapshot integrity:** how purchase-time values survive catalog changes and browser reloads, and what local storage cannot guarantee.
4. **Testing boundaries:** how a one-shot Storage mock proves browser failure/retry without adding a production test switch; why live API checks remain separate from deterministic mocks.
5. **Honest release readiness:** keyboard/responsive evidence, runtime validation, dependency triage, and the difference between a local demo and authenticated server commerce.

Public status: **not deployed by this task**. Add a real URL only after deployment and verification. Do not claim real payments, server order storage, shipment tracking, performance percentages or business impact.
