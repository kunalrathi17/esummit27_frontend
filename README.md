# E-Summit · IIIT Nagpur

This repository holds the shared frontend foundation for E-Summit. Each feature owns its UI and domain code. The App Router connects those features to public URLs, shared layouts and search metadata. Event and speaker records are labelled development fixtures.

## Local development

Use npm and commit changes to `package-lock.json` together with dependency updates. Use a current Node.js LTS release (Node 24 recommended).

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Set `SITE_URL` to the public HTTP(S) origin before building for deployment. The local fallback is `http://localhost:3000`. This server-side variable supplies absolute canonical, social, structured-data and sitemap URLs. Rebuild after changing it.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Type checking generates the installed Next.js version’s route helpers before running TypeScript. The production server serves the most recent build.

## Stack and ownership

Next.js 16 App Router, React 19, strict TypeScript and Tailwind CSS 4. Development and production use webpack with the Tailwind PostCSS plugin. ESLint uses the Next.js Core Web Vitals and TypeScript presets. Follow the existing two-space indentation, double quotes and semicolons.

| Location | Responsibility |
| --- | --- |
| `src/app/` | URL entries, layouts, error boundaries, metadata, robots and sitemap. Pages resolve route params, request data and render feature components. |
| `src/features/<feature>/components/` | Feature-specific UI, including page-level components. Contact and gallery each have their own feature. |
| `src/features/events/{api,data,types,utils}/` | Public read interface, replaceable fixtures, domain types and URL construction. Keep other domains' data in their own features. |
| `src/components/layout/` | Navbar, Footer and PageContainer, which supplies the main landmark. |
| `src/components/ui/` and `shared/` | Primitive controls such as Button, and cross-feature components such as JsonLd. |
| `src/config/` | Site identity, origin and navigation. |
| `src/lib/{api,seo,utils,constants}/` | Infrastructure shared across features. Add implementations when a caller needs them. |
| `src/types/` | Domain-independent shared types. Keep single-feature types in the feature. |
| `public/` | Local images grouped by purpose, icons, fonts, favicon and default social card. Local assets use root-relative paths. |

Use `@/` for imports from `src/`. Keep shared infrastructure independent of feature modules. Use PascalCase for components, descriptive camelCase functions and kebab-case URL segments. Default to Server Components. Isolate browser state and event handlers in the smallest interactive component. The root error boundary uses the framework’s client-side retry callback.

## Routing and adding a feature

| Route group | URLs | Layout |
| --- | --- | --- |
| `(public)` | `/`, `/about`, `/events`, `/events/[slug]`, `/speakers`, `/speakers/[slug]`, `/sponsors`, `/contact`, `/gallery` | Shared navigation, main landmark and footer |
| `(auth)` | `/sign-in`, `/register` | Independent main landmark and inherited noindex metadata |

Parenthesized segments organize files without changing URLs. Every URL has its own page entry. Each page supplies a descriptive heading. Use real links for navigation and buttons for actions.

For example, a contributor adding a public schedule can work in one feature branch:

1. Create `src/features/schedule/components/SchedulePage.tsx`. Keep schedule-specific types and data reads in sibling folders as needed.
2. Create `src/app/(public)/schedule/page.tsx`. Export metadata using `pageMetadata(title, description, "/schedule")` and render SchedulePage with its data.
3. Add the page to `src/config/navigation.ts` if it belongs in the navbar. The sitemap includes those public entries automatically. Add other indexable URLs directly to the sitemap generator.
4. Run the checks above and open the new route. Existing event, speaker and auth modules need no edits.

## Events and SEO

Add a record in `src/features/events/data/sample-events.ts` using the SummitEvent type. Give it a unique, stable lowercase hyphenated slug, a distinct title and a description. Start with `status: "draft"`. Add a confirmed ISO 8601 start date (include a time zone for timed events) and venue when available. Set the status to `published` and rebuild to expose the detail page, listing link and sitemap entry.

The async functions `getAllEvents()` and `getEventBySlug()` expose published records only. The listing, build-time parameter generation, detail route and sitemap use this interface. To integrate a backend, replace the reads inside `features/events/api/events.ts`, map responses to SummitEvent, and preserve the publication filter. A missing record returns undefined. Let operational failures reach the error boundary. Choose a revalidation strategy when introducing mutable backend data.

Each event has server-rendered content, an absolute canonical URL, Open Graph and Twitter cards, and Schema.org Event JSON-LD derived from the visible record. The detail routes accept only slugs generated at build time. This keeps unknown and draft slugs at HTTP 404 before streaming begins. The fixtures intentionally omit unconfirmed dates and venues. Replace the samples and verify structured data with confirmed details before launch. Discovery signals support crawling and indexing. Search engines independently determine index inclusion and eligibility for rich results.

Static public pages reuse the metadata helper. Keep canonical paths consistent with the route’s URL. Robots.txt points crawlers to the sitemap. Authentication pages allow crawlers to read the noindex directive and stay out of the sitemap. Apply the same noindex policy to future private layouts and enforce authorization on the server for protected data.

## Branches and pull requests

Branch from current main, for example `feat/events-list`, `fix/event-canonical` or `docs/local-setup`. Keep one feature or infrastructure change per PR. Coordinate shared navigation and config changes with other contributors. Include affected paths, verification commands and results, and any changes to data or environment contracts. For SEO changes, inspect the served HTML, status codes and sitemap with the production server running.
