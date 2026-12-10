# Sudden Valley Safe Cycling website

The public website for Sudden Valley Safe Cycling (SVSC), a local volunteer group working for
safe cycling and recreation on the roads and trails in and around Sudden Valley, Washington.

> **Status: draft.** The site shows a "draft" banner and asks search engines not to list it until
> the items in [docs/launch-checklist.md](docs/launch-checklist.md) are done.

## If you want to change what the site says

You do not need to install anything. Every word on the site lives in the [`content/`](content)
folder as a plain text file, and you can edit those files in your browser on GitHub.

Start with **[CONTRIBUTING.md](CONTRIBUTING.md)**. It has step-by-step recipes for the common jobs:
add an event, post an update, mark a parking spot as verified, fix a typo. Updates and events can
also be written in the editor at `/admin/`, with no files to edit (see
[docs/editor-setup.md](docs/editor-setup.md)).

## If you want to work on the code

You need [Node.js](https://nodejs.org/) 22 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. English is at `/`, Spanish at `/es/`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site on your computer and reloads as you edit. |
| `npm run build` | Builds the finished site into `out/` as plain HTML files. |
| `npm run preview` | Serves `out/` at <http://localhost:4321> with Cloudflare's local tool, the same way the live site is served. |
| `npm run check:content` | Checks every file in `content/` and lists what is unfinished. |
| `npm run check:routes` | Checks that every page exists in English and in Spanish. |
| `npm run check:launch` | Like `check:content`, but fails if anything is unfinished. Run before going live. |
| `npm run lint` | Checks the code for common mistakes. |
| `npm run typecheck` | Checks the code's types. |
| `npm run test:a11y` | Runs the automated accessibility, keyboard, print, share-image and hosting tests against `out/`. Run `npm run build` first. |

To see content marked `draft: true` while you write it, run `SHOW_DRAFTS=1 npm run dev`.

## How it is put together

- **[Next.js](https://nextjs.org/) with React**, exported as static files (`output: "export"`).
  Every page is complete HTML before it reaches a browser, which is what search engines and slow
  phones need. There is no server.
- **Content is files, not a database.** Markdown for long pages, YAML for lists. Each file's shape
  is defined in [`src/lib/content/schemas.ts`](src/lib/content/schemas.ts), so a missing date or a
  misspelled status fails the check with a message that names the file and the field.
- **Two languages.** English pages are in `src/app/(en)/` and their Spanish twins are in
  `src/app/(es)/es/`. Each route file is a few lines that hand off to a shared page template in
  `src/views/`. A Spanish page with no translation yet shows the English text, says so, and is kept
  out of search results.
- **Search engines.** Each page sets its own title, description and canonical address. The build
  writes `sitemap.xml`, `robots.txt`, structured data (organization, events, FAQ, articles,
  breadcrumbs), an RSS feed (`/feed.xml`), a calendar feed (`/calendar.ics`), and a share image
  for every page (`/og/`), which is the picture shown when a link is posted.
- **Accessibility.** The target is WCAG 2.2 Level AA. Automated tests run on every proposed change:
  accessibility rules, keyboard use (every Tab stop is visible and on screen), and no sideways
  scrolling on a phone.
- **Print.** "Where can I park?" prints as a one-page guide with a QR code back to the live page.
- **Hosting.** Cloudflare Workers, serving the built files. The settings are in `wrangler.jsonc`.
  See [docs/hosting.md](docs/hosting.md). The only server code is GitHub sign-in for the editor
  at `/admin/` (`worker/index.ts`) and the `/workparty` command in Slack (`worker/slack.ts`, see
  [docs/slack-setup.md](docs/slack-setup.md)).
- **Review.** A change reaches `main` only through a pull request whose checks pass. The one
  exception is a work party an organizer approves in Slack, which is checked against the event
  rules and then added directly. Claude, an AI
  assistant, also reads each pull request and leaves a comment with notes. The notes are
  suggestions: a person decides what is merged. The instructions it follows are in
  `.github/workflows/claude-review.yml`.

```text
content/            Everything the site says. Editors work here.
docs/               Guides: launch checklist, hosting, the editor.
public/             Files served as they are (images, _headers, the editor in admin/).
scripts/            The content and route checks.
src/app/            The address of every page, in English and Spanish.
src/views/          The page templates both languages share.
src/components/     Reusable pieces: header, footer, signs, notices.
src/i18n/           Short interface texts (menu, buttons) in both languages.
src/lib/            Reading content, dates, search settings, feeds.
tests/              Accessibility, keyboard, print and hosting tests.
worker/             GitHub sign-in for the editor at /admin/.
wrangler.jsonc      Settings for Cloudflare, which hosts the site.
PRODUCT.md          Who the site is for and what it must never do.
```

This project uses a newer Next.js than most tutorials describe. Its own documentation ships inside
`node_modules/next/dist/docs/`; read the relevant page there before changing how routing or the
build works.

## Rules for a public repository

Everything committed here is public, permanently. Deleting a file later does not erase it from the
history. Never commit:

- subscriber lists or anyone's private contact details,
- private email threads, or drafts about talks that are still in progress,
- passwords, keys or tokens,
- photos of identifiable people without their recorded consent (a parent or guardian for children).

## Not built yet

These are planned and deliberately switched off or absent: the email sign-up form, the contact
form, polls, campaign donations, the interactive map, route maps, the timeline, Friends of SVSC,
and the work-party archive. Donations stay off until SVSC confirms who receives and manages the
funds.

## License

Code is under the [MIT license](LICENSE). The words in `content/` are under
[CC BY 4.0](content/LICENSE.md). Photos belong to their photographers.
