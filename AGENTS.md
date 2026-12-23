# Guidance for AI coding agents

This is the public website for Sudden Valley Safe Cycling (SVSC), a volunteer group. Humans who are
not professional developers maintain it. Keep the code plain and the comments in plain language.

## Read first

- `PRODUCT.md`: who the site is for, what it must never claim, and the voice.
- `README.md`: how the project is put together and the commands.
- `CONTRIBUTING.md`: how content is edited, and the writing rules.

## Rules

- **Never invent facts.** No testimonials, counts, statuses, names, dates or quotes that are not in
  `content/` or supplied by the user. If a fact is missing, add a `> TODO:` note in the content
  file instead of guessing.
- **Facts and SVSC's position stay in separate places.** On the Gate 13 page they are separate
  files (`gate-13.*.md` and `gate-13-position.*.md`). Do not blend them.
- **Parking guidance is safety information.** Base it on the owner's published rules and link them.
  Keep the advice to follow posted signs. Never say a person has checked a location unless the user
  says so. (SVSC removed the "not yet verified" labels on 2026-12-23.)
- **Nothing private in the repository.** No personal contact details, subscriber data, keys, or
  photos of identifiable people without recorded consent.
- **Donations stay off** (`features.donations` in `content/site.yaml`) unless the user explicitly
  says SVSC has confirmed how funds are handled.
- **Every page exists in English and Spanish.** A new route needs a file in `src/app/(en)/` and a
  twin in `src/app/(es)/es/`. Run `npm run check:routes`.
- **Interface text goes in `src/i18n/messages.ts`** in both languages. Mark new Spanish as needing
  review in the pull request.
- **Accessibility target: WCAG 2.2 AA.** Color is never the only signal. Every interactive control
  works by keyboard and has a visible focus ring. Run `npm run build && npm run test:a11y`.
- **Writing:** plain language, about a grade 8 reading level, no em dashes in copy, abbreviations
  spelled out on first use, official place names (Lookout Mountain Forest Preserve, Stimpson
  Family Nature Reserve).
- **The look is a trailhead kiosk.** Green signboards are SVSC speaking. Brown planks point
  somewhere. Yellow is news about the road. Paper notices are pinned to the board. Reuse the
  classes in `src/app/globals.css` before adding new ones.

## Before you finish

```bash
npm run check:content
npm run check:routes
npm run lint
npm run typecheck
npm run build
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
