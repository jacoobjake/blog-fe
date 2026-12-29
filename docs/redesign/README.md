# Site redesign plan

Status: phase 1 (layout in code) has shipped. Phase 2 (content managed from the admin) hasn't started; it's tracked in the [roadmap](../roadmap.md).

- **Mockup canvas (private to the owner):** https://claude.ai/artifact/URHfHUMESAg7HRdVzPgnNn
- **Offline copies:** `docs/redesign/mockups/*.dc.html`. These are Claude Design canvas files, not standalone pages. Read them for structure, copy, inline styles and the interaction logic in the `<script type="text/x-dc">` block at the end of each file. `{{ name }}` holes are filled by that script.
- **Backend plan for admin-managed content (phase 2):** `blog-api/docs/profile-content-plan.md`.

## Goals

- The homepage becomes a short introduction (who I am, what I do, family), followed by one question: "How would you like to get to know me?" It offers two doors: **Professional** (`/work`) and **Personal** (the story and the blog).
- Each door has its own URL, so the right one can be shared directly.
- The tone is playful but professional. The professional side must hold up for a hiring manager.
- The current parallax "our story" homepage moves to its own page instead of being deleted.

## Routes

| Route | Mockup | Notes |
|---|---|---|
| `/` | `Main.dc.html` | Intro, chips, portrait with two cat photos, two door tiles that expand on hover. |
| `/work` | `Work.dc.html` | Professional profile. |
| `/work/[project]` | `Project.dc.html` | One page per side project, including "Under the hood". First one: `thepotatoengineer`. |
| `/our-story` | `Story.dc.html` | The existing story page, with a new opening: a clickable photo stack. |
| `/blogs` | `Blog.dc.html` | Listing redesign. |
| `/blogs/[slug]` | `Post.dc.html` | Reading page redesign. |

## Design tokens

The mockup palette is the chosen scheme. It lives in `styles/theme.css` (light and dark), and the additions are exposed as Tailwind colours. Prefer the token over a hex value.

| Role | Light value | Token / utility |
|---|---|---|
| Background | `#F4F7EE` | `--background` · `bg-background` |
| Ink (text) | `#1F2A16` | `--foreground` · `text-foreground` |
| Accent (fills) | `#5C8A1A` | `--accent` · `bg-accent` |
| Accent as text / links | `#4D7417` | `--accent-strong` · `text-accent-strong` |
| Secondary text (meta and secondary body copy) | `#5A6650` | `--muted` · `text-muted` |
| Border | `#DCE3D2` | `--border` · `border-border` |
| Cards | `#FFFFFF` | `--surface` · `bg-surface` |
| Tinted fill | `#EEF3E6` / `#E7F0D8` | `--surface-secondary` / `--surface-tertiary` |
| Dark band (contact panel) | `#1F2A16`, text `#F4F7EE` / `#D3DBC8` | `--inverse`, `--inverse-foreground`, `--inverse-muted` |
| Lime highlight on dark panels | `#C9E39A`, text `#17200F` | `--highlight`, `--highlight-foreground` |
| Blueprint panel | `#17200F`, text `#E9F0DE`, lines `#4B5C3E`, muted `#A9B69A` | `--blueprint`, `--blueprint-foreground`, `--blueprint-border`, `--blueprint-muted` |
| Warm tint (personal side) | `#FCE9D2`, text `#2A1D10` | `--warm`, `--warm-foreground` |
| Rust eyebrows (personal side) | `#9A4613` | `--rust` · `text-rust` |
| Potato | `#E6D3A3` | `--potato` · `text-potato` |
| Olenji | `#FDBA74` | `--olenji` · `text-olenji` |
| Headings | Playfair Display 600/700, italic for emphasis | `font-serif` |
| Body | Figtree 400–700 | `font-sans` |

The mockups use a few extra shades that don't get their own tokens:
- Secondary body copy (`#4A5541`) and other secondary text use `--muted`, so every element follows the theme's one secondary colour.
- Outlined buttons and chips (`#C9D2BC` / `#D5DCCB` borders) use HeroUI's `border-border-secondary` (surface mixed 22% with its foreground), which matches those shades in both themes.

The blueprint grid lines are `rgba(201,227,154,.07)` (lime at 7%) on a 28px grid.

Dark mode:
- The existing dark values for HeroUI's own tokens are unchanged.
- The additions have first-pass dark values; for example, `--accent-strong` becomes light lime and `--rust` becomes olenji, so both stay readable. Review them once a page is built in dark mode.

Cards use 20–28px radius, 1px `#DCE3D2` borders, and lift 3px on hover. Touch targets are at least 44px.

## Pages

### `/` Landing
- Wordmark "Jake *the* Potato."
- Intro: software engineer based in [CITY]. Designs systems and architecture, builds alongside AI agents, keeps hands on the keyboard for side projects. Husband to the olenji; designated human of two cats, Jimmy and Hachi.
- Chips: Software engineer · Systems & architecture · Potato · + Olenji · + Jimmy · + Hachi.
- Portrait placeholder plus two round cat photos. Use real photos, not stickers.
- Door tiles: Work (skills: Systems design, Architecture, Agentic engineering, PHP · Laravel, Next.js · React) and Personal (Me, Family, Cats, Blog posts).

### `/work`
1. **Hero.** Eyebrow "Senior full-stack developer"; h1 "I design systems, *and the architecture* that holds them up."; a summary. Buttons:
   - Request my CV (`mailto:` with subject "CV request")
   - LinkedIn
   - GitHub

   There is **no CV download**: the CV is sent on request only.
2. **How I work:** three cards: Systems & architecture, Agentic engineering, Hands on keyboard.
3. **Skills & experience:**
   - Skill chips filter the timeline, highlighting matching jobs and dimming the rest, with a "Show all" button.
   - The timeline is an expandable list (`aria-expanded`). The current job is open by default.
   - Below it is an education line.
4. **Side projects:** cards linking to `/work/[project]` with "How it's built, and why →", plus a "More on GitHub" card.
5. **Contact band** and a link across to the personal side.

### `/work/[project]`
- Back link, eyebrow, title, one-line summary, buttons (visit, source).
- Facts row: role, stack, scale, constraint.
- Screenshot.
- **Under the hood:**
  - A blueprint diagram with guided tours ("A reader opens a post", "I publish a post") and an "Explore freely" mode.
  - Connecting lines animate during a tour; with `prefers-reduced-motion` they are solid instead.
  - A decision card shows Context / Decision / Trade-off.
  - Data: `constants/diagrams/thepotatoengineer.json` (validated by `lib/schemas/system-diagram.ts`), in the same format phase 2 stores.
- **What I'd do differently:** two numbered cards with real lessons. This section is what keeps the page honest; don't ship it with placeholders.
- Previous / next project.

Why it lives here and not on `/work`: on the profile page, a detailed diagram of the smallest system competed with years of professional work and read as overselling. On its own project page, its size matches the subject.

### `/blogs`
- Heading "Stories & notes" and a search box.
- Shelf tabs All / Life / Engineering filter the cards. **Undecided:** shelves vs one stream.
- A featured latest post, a grid, "Load more", and a "New here? Start from the beginning" banner that links to the story.

### `/blogs/[slug]`
- Reading progress bar, back link, category, hero.
- 720px reading column, pull quotes, figures.
- Tags, author card, previous/next, "More from [shelf]".

### `/our-story`
- Warm panel, "This is our story", then a photo stack of four polaroids (us, Jimmy, Hachi, wedding). Click or use arrows to cycle; it shows "1 / 4".
- The existing parallax chapters follow. **Undecided:** keep the chapters as they are, or turn them into blog posts.

## Content rules

- No phone number and no personal email on the site. Use a domain address (`hello@thepotatoengineer.com`; set up forwarding first).
- CV on request only.
- Don't showcase past employers' products as projects. Projects are my own work only.
- Don't name freelance clients.
- Stay cautious about employers: name the company, but not internal products of the current employer, cost or revenue figures, or before/after metrics about an employer's processes. Those go in the CV only.
- Skill tags on jobs must be honest. Only tag a job with what was actually used there.

## Open questions

- A second side project, or drop the placeholder card.
- Are blog-fe and blog-api going to be public (for the "Source" button)?
- Shelves (Life / Engineering) or a single blog stream?
- What happens to the story chapters?
- The architecture decisions' trade-offs are drafts written from the code. Rewrite them in my own words, and add the "What I'd do differently" lessons.
- Domain move to `thepotatoengineer.com` (bought 2026-12-12): DNS, Worker custom domain, and email forwarding.

## Implementation plan

### Phase 1: layout in code
Content is hard-coded or kept in typed constants, so phase 2 can swap the source without touching the components.

1. Move the current homepage to `/our-story`, unchanged.
2. Set up tokens and fonts (Tailwind theme / CSS variables), and build shared components: section heading, chip, card, door tile.
3. Build `/` (landing).
4. Build `/work`. Put jobs, skills and projects in `constants/` with the same shape as the phase 2 models (see the backend plan).
5. Build `/work/[project]` and the `SystemDiagram` component. It takes the diagram JSON as a prop and renders strings as text only (no `dangerouslySetInnerHTML`). Validate the JSON with a zod schema shared with the admin preview.
6. Redesign `/blogs` and `/blogs/[slug]`.
7. Add the photo-stack opening to `/our-story`.
8. Accessibility pass: keyboard support for tabs, filter chips and the timeline; reduced motion; contrast on the blueprint panel; a stacked layout for the diagram on small screens (the mockup only scrolls sideways below 860px).

### Phase 2: content managed from the admin
Goal: content edits don't need a deploy. The existing blog already works this way: an admin save goes through REST and then `revalidatePath`.

- What becomes editable: jobs, skills, education, projects (including write-ups in the Craft.js editor, and the diagram JSON), and a small settings table for hero and contact text.
- What stays in code: page layouts, nav, landing tiles.
- **Diagram editor:** a JSON field with a live preview.
  - The preview renders the **same** `SystemDiagram` component from the unsaved text, on the client.
  - Validate with zod in the browser, and again in Laravel on save.
  - The checks must cover cross-references: edges, steps and nodes must point to ids that exist.
  - Keep the previous value so a bad edit can be restored.
  - Possible later: drag nodes in the preview to set `x` / `y`.
- Revalidate `/work`, `/work/[project]` and `/` after a save, the same way `lib/actions/revalidate-public-blogs.ts` does for posts.

See `blog-api/docs/profile-content-plan.md` for models, routes and validation.
