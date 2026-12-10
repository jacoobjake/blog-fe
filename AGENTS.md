# AGENTS.md

## Cursor Cloud specific instructions

### Service
Next.js 16 / React 19 (App Router) frontend on `:3000`. The public homepage is static story content; `/blogs` fetches published posts from the blog-api GraphQL endpoint. Requires the blog-api backend running (default `http://localhost:8000`).

### API conventions
- **Reads use GraphQL** (`POST /graphql`) for all modules — blogs, authors, assets, auth (`me`), users, tags, etc.
- **Writes use REST** under `/api/admin/*` and `/api/assets`.
- New modules should follow the same split: GraphQL queries for fetch/list/detail, REST for mutations.

### Runtime gotchas
- Requires `.env.local` with `NEXT_PUBLIC_API_BASE_URL` (e.g. `http://localhost:8000`); both the server and browser fetchers throw if it is missing. `NEXT_PUBLIC_GRAPHQL_PATH` defaults to `/graphql`.
- Blog `json_content` is expected to be lz-string compressed. A blog created with a plain base64 body still shows on the `/blogs` listing but renders blank on the detail page — that is a test-data encoding mismatch, not an app bug.
- `npm run dev` runs the webpack dev server (`next dev --webpack`).
- `npm run lint` currently reports pre-existing lint errors in the repo; the tooling itself works (exit code non-zero is expected on the current codebase).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
