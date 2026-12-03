# GitHub and Vercel release guide

Prepared November 19, 2026. No repository, commit, push or deployment has been created by this release task. The application has been tested locally, not on a public URL.

## Repository preparation

The current directory has no `.git` directory or configured remote. It is a publishable source folder, not yet a clean/dirty Git checkout. The candidate release includes `src`, `public`, `tests`, configuration, package files, documentation, audit snapshots and `screenshots/release`.

`.gitignore` excludes dependencies, `.next`, `.vercel`, all `.env*` except the public `.env.example`, TypeScript incremental caches, browser traces/reports and historical screenshot directories. Do not force-add ignored paths. Browser test artifacts use fictional data, but traces can capture page/session details and should remain local.

No private key/API-key token patterns were found in the source/document/configuration scan. No real environment file was present. The only intentional credential is the public demo account documented in README. This is a scoped scan, not proof that every possible secret format has been detected.

### Commands to run only after approval to commit and publish

From this project directory in PowerShell:

```powershell
git init -b main
git add .
git status --short
git diff --cached --stat
git diff --cached --check
git diff --cached
git check-ignore .env.local .vercel/project.json node_modules/ .next/ tsconfig.tsbuildinfo test-results/results.json
git ls-files .env.example screenshots/release
```

Review the staged files before continuing. They should not include `.env.local`, `node_modules`, `.next`, `.vercel`, traces or old screenshots. If Git requests an identity, configure your own name and email; no identity has been invented here.

Suggested initial commit message:

```powershell
git commit -m "feat: release FORME portfolio storefront with browser QA"
```

For an existing remote repository that already has project history, review that history and use an appropriate branch rather than force-pushing this new history. Suggested separate follow-up messages: `test: cover checkout storage failure and retry in Chromium` and `docs: prepare portfolio presentation and Vercel release guide`.

After you explicitly approve creation of an empty GitHub repository named `forme`, create it in your chosen account. Do not initialize it with another README. Then run:

```powershell
$repositoryUrl = Read-Host 'Paste the HTTPS URL of your approved empty GitHub repository'
git remote add origin $repositoryUrl
git remote -v
git push -u origin main
```

These commands are instructions, not actions already performed. Creating a remote/pushing and deploying require your explicit approval if you want the assistant to execute them.

## Vercel compatibility

- Use the **Next.js** framework preset and the directory containing `package.json` as Root Directory.
- Node **24.x** is pinned in `package.json` to match the locally tested major. Vercel supports this major; minor versions are managed by Vercel. See [supported Node versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).
- Install command: `npm ci`. Build command: `npm run build`. Leave Output Directory at the Next.js preset default. Do not configure a static-export output directory or an SPA catch-all rewrite.
- `next.config.js` uses standard App Router behavior and a project-relative tracing root; it contains no hardcoded local hostname. `/products/[id]` is a dynamic Next route. Protected routes have client-side demo guards, not server authorization.
- `NEXT_PUBLIC_API_BASE_URL` is optional; it defaults to `/catalog`. It is a public build-time value, never a secret. A replacement host must serve `products.json` and `categories.json` with the same contracts and allow browser CORS requests from the deployed origin.
- Product data and image requests come from the visitor's browser. The live external API worked locally; availability, CORS and image access must be checked again on the deployed URL.
- Images use `next/image` with `unoptimized`; no Next image proxy allowlist is required for the present implementation. If optimization is enabled later, configure allowed remote image sources deliberately.
- Cart, orders and demo identity live in localStorage. Different preview/production domains have different browser storage. Nothing is written to a Vercel filesystem/database, and no payment or shipment service exists.
- Browser tests are development tooling. The failure mock exists only under `tests/e2e`, is injected by Playwright into its isolated browser context, and has no application route, public flag or UI switch.

## Deployment steps after explicit approval

1. Sign in to Vercel and choose **Add New → Project**, then import the approved GitHub repository. Grant access only to the repository you intend to deploy.
2. Check the settings above. Set the optional public API URL for the intended environment before building, or keep the default. No secret is needed by the current app.
3. Review the settings and deploy only when authorized. Vercel supplies the URL; none is assumed in this project.
4. Test the actual URL: open and refresh all seven routes, log in/out, search/filter/sort, change/remove cart items, submit fictional shipping details, verify one order and a cleared cart, then refresh orders. Check images, console, mobile menu and checkout at 375/768/1440px.
5. Confirm the demo disclaimer is visible, then add the verified URL to README/CV. Until that check passes, describe deployment as prepared, not publicly verified.

Import and deployment behavior follows the official [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs) and [Git integration](https://vercel.com/docs/git) documentation. Future pushes to an integrated branch can trigger deployments; account/project controls should be reviewed when connecting it.
