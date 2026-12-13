# E-Summit frontend contributor instructions

Use npm and the committed lockfile. On a fresh checkout, run `npm ci` to install dependencies and the version-specific Next.js guides referenced below. Use the scripts in `package.json` for development and production builds. Both select webpack for the Tailwind CSS 4 PostCSS setup.

## Adding or changing a page

- Put the route entry in `src/app/(public)/` or `src/app/(auth)/`. Route groups select the layout and are omitted from URLs. Both layouts already supply the main landmark.
- Keep page entries thin. Resolve params and request data in the route, then pass typed props to a component in `src/features/<feature>/components/`. Keep domain-specific reads and types in that feature. Use `src/components/` for shared UI and `src/lib/` for shared infrastructure.
- Use strict TypeScript and the `@/` alias for imports from `src/`. Prefer Server Components and limit client boundaries to components that need interactivity or browser APIs.

## Publishing and discovery

- Build page metadata with `pageMetadata()` in `src/lib/seo/metadata.ts`. Use the origin from `src/config/site.ts` for absolute URLs. Set `SITE_URL` before the production build.
- Read published events through `getAllEvents()` and `getEventBySlug()` in `src/features/events/api/events.ts`. Keep the listing, detail HTML, metadata, Event JSON-LD and sitemap consistent with those records. Use confirmed dates and venues when available.
- Event and speaker detail routes generate their accepted slugs at build time. Rebuild when publishing a slug. Draft and unknown event URLs must return HTTP 404. Keep auth and private pages out of the sitemap and apply `noindex` in their layouts.

## Verifying changes

For code changes, run `npm run lint`, `npm run typecheck` and `npm run build`. For routing or SEO changes, serve the build with `npm start` and inspect the HTTP responses. Compare the canonical URL, title, description, social tags and JSON-LD for two published events. Check published URLs in `/sitemap.xml`, draft exclusion, and HTTP 404 for a missing slug.

See the [README](README.md) for the folder map, an example feature workflow and pull request conventions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
