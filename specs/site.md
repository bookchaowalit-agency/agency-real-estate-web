# Requirements and acceptance criteria: agency-real-estate-web

What this site must do, and how to see that it does. Taken on 2026-12-31 from `PRODUCT.md` and from the behaviour that the
tests already hold; it adds no new promise. A named test checks the main part of its criterion, not every word of it. What the site is, for whom and what it must not claim: `PRODUCT.md`.

## Acceptance criteria

### AC-01 Home page

- **Given / when:** A visitor opens `/`.
- **Then:** The page shows the promise, the offer, its scope and the readiness note that belongs to the site's status.
- **Checked by:**
  - `tests/home.test.tsx`: "renders the promise, scope, readiness and the no-intake notice"

### AC-02 Service page

- **Given / when:** A visitor follows the service link.
- **Then:** The page lists the workflow, the deliverables, the evidence boundary and the readiness gate, and carries its structured data.
- **Checked by:**
  - `tests/home.test.tsx`: "renders the workflow, deliverables, evidence boundary and readiness gate"
  - `e2e/site.e2e.ts`: "a service page opens from the services list, carries its structured data and goes back home"

### AC-03 One service only

- **Given / when:** A visitor opens a service address that does not exist.
- **Then:** `/services/` lists one service, the export holds its one page, and any other address below `/services/` is not a page of this site.
- **Checked by:**
  - `tests/pseo.test.ts`: "pre-renders exactly one service route"
  - `tests/pseo.test.ts`: "renders the landing page for the known slug and 404s any other slug"
  - `e2e/errors.e2e.ts`: "an unknown service address is a 404, not a service page"

### AC-04 Way back

- **Given / when:** A visitor opens an unknown address.
- **Then:** The 404 page is readable Thai and links back home.
- **Checked by:**
  - `tests/home.test.tsx`: "renders the service index and the not-found page"
  - `e2e/errors.e2e.ts`: "an unknown address gets the 404 page with a link back home"

### AC-05 No data collected

- **Given / when:** A visitor looks for a way to send data.
- **Then:** This site has no form, and asks for and keeps no customer data. Inquiries go through a link to the approved form on another site.
- **Checked by:**
  - `tests/home.test.tsx`: "renders the promise, scope, readiness and the no-intake notice"
  - `tests/home.test.tsx`: "links twice to the pre-rendered service page and has no form"
  - `e2e/site.e2e.ts`: "the home page has one main heading and no form or field that collects data"
  - `tests/home.test.tsx`: "leads out to the approved form once, from the home page only"

### AC-06 Kept out of search

- **Given / when:** The site is built without a public address, or without `NEXT_PUBLIC_SITE_INDEXABLE=true`.
- **Then:** Pages are noindex, robots closes the site to search crawlers (link-preview bots may still fetch the card) and the sitemap is empty.
- **Checked by:**
  - `tests/site.test.ts`: "stays noindex without an approved public URL and explicit flag"
  - `tests/routes.test.ts`: "disallow search crawlers and list nothing by default, but let link-preview bots fetch the social card"
  - `e2e/errors.e2e.ts`: "search engines are kept out: robots disallows all, the sitemap lists no pages, every page is noindex"

### AC-07 Opened to search on purpose

- **Given / when:** The owner approved the address and both settings are given.
- **Then:** Search crawlers are allowed, training crawlers stay out, and the sitemap lists the real pages. An address with a query, fragment or credentials is refused. The code checks the form of the address, not the approval: that stays with the owner.
- **Checked by:**
  - `tests/routes.test.ts`: "puts the training-crawler rule first and leaves search engines and AI assistants out of it"
  - `tests/routes.test.ts`: "allow crawling and list the three trailing-slash routes only when indexing is approved"
  - `tests/site.test.ts`: "rejects base URLs whose query, fragment or credentials would leak into canonical links"

### AC-08 Link preview

- **Given / when:** Someone shares a link.
- **Then:** The preview picture is a 1200x630 PNG drawn from the current text. With no public address set, its link is the https production address.
- **Checked by:**
  - `tests/opengraph.test.tsx`: "is a committed 1200x630 PNG in public/, not a route handler (AGENTS.md: no API routes)"
  - `tests/opengraph.test.tsx`: "was drawn from the current site data (title, world, scope, colours, domain): else run node scripts/og.mjs"
  - `tests/opengraph.test.tsx`: "points og:image and twitter:image at an absolute https .png on the site's own domain without NEXT_PUBLIC_SITE_URL"

### AC-09 Error reports

- **Given / when:** The page fails in a browser.
- **Then:** With no Sentry address nothing is sent. With one, user, request data, breadcrumbs and query strings in addresses are removed from each error before it goes out. The SDK's own session and delivery reports do not pass this filter. Free text inside an error message is not searched for personal data, so messages must not contain any.
- **Checked by:**
  - `tests/sentry.test.ts`: "Sentry stays disabled when no DSN is configured"
  - `tests/sentry.test.ts`: "Sentry reports errors only: no PII, tracing, trace headers or breadcrumbs"
  - `tests/sentry.test.ts`: "scrubEvent drops request data, user, breadcrumbs and extra context"
  - `tests/sentry.test.ts`: "strips query strings from URLs in the exception message, frames and debug images"

### AC-10 Keyboard

- **Given / when:** A visitor uses only the keyboard.
- **Then:** Tab reaches the main links and Enter opens them.
- **Checked by:**
  - `e2e/site.e2e.ts`: "keyboard only: Tab reaches the first link in the main content and Enter follows it"

### AC-11 Visible focus

- **Given / when:** A visitor moves through the page with Tab.
- **Then:** The colour of the focus ring stands out from the page background by 3:1 or more.
- **Checked by:**
  - `tests/ux-floor.test.tsx`: "draws the focus ring at 3:1 or more on the page background"

## Done when

1. `npm run lint`, `npm run typecheck`, `npm test` and `npm run check` pass, and so does CI on the pull request.
2. Every criterion above still holds. A change of behaviour changes its criterion and its test in the same pull request.
3. After the merge the live address in `PRODUCT.md` answers 200 and shows the change.
