# Security review — 19 November 2026

This is a client-side portfolio demo, not a production commerce system. Demo credentials are public. Local session data is editable and provides no server authorization. Do not enter real personal information. No payment details are collected.

## Dependency results

`npm audit --omit=dev`: **0 vulnerabilities**. `npm audit`: **0 vulnerabilities**, including development tooling. Raw snapshots are in `audit-production.json` and `audit-full.json`; these results describe this lockfile on the review date, not a security guarantee.

Compatible overrides update PostCSS to 8.5.33 and the affected legacy brace-expansion branch to 1.1.22. The production build, lint, types and regression tests passed with these resolutions. Next.js remains 15.5.29. No forced major upgrade or lint-stack downgrade was applied. Revisit overrides when upstream dependencies resolve patched versions themselves.

## Historical advisory — withdrawn

[GHSA-fc5q-39xc-vjpf](https://github.com/advisories/GHSA-fc5q-39xc-vjpf): picomatch regular-expression denial of service through repeated extglobs. The advisory affects versions <=4.0.7 and listed no patched version when reviewed. The November 19 recheck confirms that GitHub withdrew the advisory on November 18. The earlier audit reported it as high, CVSS 7.5; it is no longer an active npm audit finding. The count changed without replacing picomatch.

The earlier 13 package findings were in the development dependency graph. They represented the underlying advisory and packages that depend on it, not 13 separately demonstrated application exploits.

| Reported package | Relationship |
|---|---|
| eslint-config-next | Direct development dependency |
| @next/eslint-plugin-next | Transitive development dependency |
| @typescript-eslint/eslint-plugin | Transitive development dependency |
| @typescript-eslint/parser | Transitive development dependency |
| @typescript-eslint/type-utils | Transitive development dependency |
| @typescript-eslint/typescript-estree | Transitive development dependency |
| @typescript-eslint/utils | Transitive development dependency |
| eslint-import-resolver-typescript | Transitive development dependency |
| fast-glob | Transitive development dependency |
| fdir | Transitive development dependency |
| micromatch | Transitive development dependency |
| picomatch | Transitive development dependency; advisory source |
| tinyglobby | Transitive development dependency |

The realistic exposure is build/lint tooling processing attacker-controlled glob patterns. Storefront search/filter input is not passed into these tools. No remotely exploitable storefront path was demonstrated. Builds still install development tools, so a clean production-only audit does not make the build environment immune.

Use trusted build configuration and review changes to patterns/configuration. Continue routine dependency audits and compatible updates. Do not claim that advisory withdrawal proves all glob patterns are inexpensive to process. npm's proposed eslint-config-next 14.2.35 downgrade would mismatch Next 15 and is not an appropriate blind fix. Removing lint tooling would reduce audit counts at the cost of useful checks and would not be a meaningful security improvement.

## Application boundaries

- Checkout uses a synchronous in-memory guard against repeated submission. It is not a server-side idempotency mechanism or a cross-tab lock.
- Orders save before cart clearing. If saving fails, the cart remains and retry is allowed. If clearing alone fails, the order remains saved and the UI warns against resubmitting. Revisiting checkout with retained data can still create another demo order.
- Browser storage can be cleared, edited, denied, or exhausted. Invalid carts/orders expose recoverable error states; they are not trusted server records.
- Catalog JSON and images are bundled under `public/catalog` and served from the app origin by default. Product images use intrinsic dimensions and lazy loading, without a Next image optimization proxy.
- A real deployment handling customers would need server authentication, authorization, validated pricing, durable transactions, payment-provider integration and privacy controls. Those are outside this demo's scope.
