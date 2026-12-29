# blog-fe roadmap

The admin and public page side of planned work. Data, rules and jobs are in `docs/roadmap.md` in [blog-api](https://github.com/jacoobjake/blog-api). Features that need both use the same name in both files, and the API part ships first.

- **Approved:** agreed, not started.
- **Planned:** wanted, but the design isn't agreed yet.
- **Undecided:** needs a yes or no first.

| Feature | Status | Also needs blog-api |
|---|---|---|
| [SEO for each post](#seo-for-each-post) | Planned | No |
| [Separate publishing](#separate-publishing) | Planned | Yes |
| [Scheduled publishing](#scheduled-publishing) | Approved | Yes |
| [Categories](#categories) | Approved | Yes |
| [Post revisions](#post-revisions) | Approved | Yes |
| [Full-text search](#full-text-search) | Approved | Yes |
| [Profile content](#profile-content) | Planned | Yes |
| [Editing a slug](#editing-a-slug) | Undecided | Yes |
| [Small fixes](#small-fixes) | Undecided | No |

The approved features were agreed in this order: scheduled publishing, categories, revisions, search. Where the others fit is still open.

## SEO for each post

Give every post its own title, description and share image. Posts use the site-wide title and description today. The API already returns what this needs.

## Separate publishing

Save changes to a published post without showing them, then publish them when ready.

- Auto-save and Save keep changes private. A separate action publishes them.
- Show when a published post has unpublished changes.
- Refresh the public pages only when something public changes. A manual save of a draft refreshes them for no reason today.

## Scheduled publishing

- Add a date and time picker to the post details, in the editor and on Blog details.
- Show Draft, Scheduled or Published as the status, with a "Scheduled only" filter and a dashboard count.
- Refresh the cached public pages when a scheduled post goes live. How blog-api triggers that is open.

## Categories

- Add a category picker, with one category per post.
- Browse by category on `/blogs`, and filter by it in the admin.

**Open:**
- Post cards show the first tag as the category line. Should the real category replace it?
- Would "Life" and "Engineering" categories settle the shelves question in the [redesign plan](redesign/README.md#open-questions)?

## Post revisions

- List a post's versions with the date and author, linked from the editor and Blog details.
- Preview a version, and restore it after a confirmation.

## Full-text search

One search box on `/blogs` and on the admin blog list, covering title, description and body.

## Profile content

Manage the `/work` jobs, skills, projects and diagrams from the admin. The admin and diagram editor are described in the [redesign plan](redesign/README.md#phase-2-content-managed-from-the-admin), and the API in `docs/profile-content-plan.md` in blog-api.

## Editing a slug

A slug is fixed once a post is first published, so a typo in it can't be corrected in the admin.

## Small fixes

- **Dark mode on a first visit:** on a device set to dark, the site flashes dark and then switches to light. It should follow the device.
- **Lists that fail to load:** the blog and author lists show "No results found" instead of an error.
- **"Leave without publishing?" prompt:** ask before leaving the editor. Separate publishing may make this unnecessary.

## Ideas, not agreed

Public accounts, bookmarks, comments, social sharing, analytics, RSS and a sitemap.
