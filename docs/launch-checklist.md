# Launch checklist

The site stays a draft (banner on every page, hidden from search engines) until every item here is
done. `npm run check:launch` checks most of the content items for you and lists what is left.

## Decisions only SVSC can make

- [x] Choose the domain name: suddenvalleysafecycling.org, registered at Cloudflare.
- [ ] Decide who holds the domain registration for the long term. It should be a Cloudflare
      account that SVSC controls, with at least two administrators.
- [ ] Name at least two administrators each for GitHub, Cloudflare, the domain and the email
      service.
- [x] Confirm the license for the site's text: CC BY 4.0, confirmed by SVSC on 2026-12-09 (`content/LICENSE.md`).
- [ ] Decide whether SVSC is a registered organization, an informal group, or under a fiscal
      sponsor. Donation wording depends on this. Donations stay off until it is settled.
- [ ] Choose the email service for the mailing list, and the postal address that goes in its
      footer.

## Content

- [x] **Parking.** The check of each location by a person was dropped on purpose, not finished: the
      project lead decided on 2026-12-23 that it is not needed. Each location in
      `content/parking.yaml` links the owner's published rules instead. Mossy Roc was removed that
      day: it is private, and parking there is for people using the disc golf course.
      Still worth asking, but not needed for launch: whether the sign at Stimpson limits who may
      park there, and where SVCA lets visitors park to use the trails.
- [ ] **Gate 13.** Add one sentence that says what "Gate 13" is, in SVSC's own words. (The votes,
      motion wording and County record link were checked against the November 10 minutes by
      Ryan LeCours on 2026-12-10.)
- [ ] **Take action.** Confirm each recipient in `content/take-action.yaml` and their role.
- [x] **About.** Mission published 2026-12-10; "How SVSC works" is written. SVSC has no formal
      board, so there are no officers to list.
- [ ] **Projects.** Write each project page and set its real status.
- [ ] **Calendar.** Add the meeting schedule and the next work party.
- [ ] **Slack.** Optional: set up `/workparty` so organizers can add work parties from Slack
      (`docs/slack-setup.md`).
- [ ] **Bus.** Add the bus route, the nearest stops, and whether buses carry bikes.
- [ ] **Resources.** Check each organization's link and one-sentence description, then set
      `confirmed: true`.
- [ ] **WMBC.** Confirm that WMBC agrees with how it is described in the FAQ, on the Resources
      page, and on the project page about new trails from Galbraith Mountain.
- [x] **Social links.** Instagram added in `content/site.yaml`. SVSC has no Facebook page.
- [ ] Remove every `TODO` note.

## Spanish

- [ ] A fluent Spanish speaker reviews every page marked `translation: pending` and changes it to
      `translation: reviewed`.
- [ ] The same person reviews the Spanish texts in the YAML files and in `src/i18n/messages.ts`.
- [ ] Write Spanish versions of the pages that only exist in English so far: `content/pages/about.en.md`
      and the three project pages in `content/projects/` (pumptrack, safer crossings, new trails from
      Galbraith). Until then the Spanish site shows these pages in English.

## Design

- [x] Replace the placeholder name plate in the header with the SVSC logo (`public/logo-mark.svg`).
- [ ] Route maps: draw a simple map for each route from its GPX file, with a written description.
      Do not publish screenshots of Trailforks.

## Accessibility

- [ ] Automated accessibility and keyboard tests pass (`npm run test:a11y`).
- [ ] A person goes through the main pages using only a keyboard. The automated tests check that
      every link and button can be reached and shows where you are; a person checks that the order
      makes sense.
- [ ] Print "Where can I park?" once on a real printer and check that the QR code scans.
- [ ] A person goes through the main pages with a screen reader (NVDA on Windows, VoiceOver on
      Mac or iPhone), in English and in Spanish.
- [ ] The pages are readable at 200% zoom and on a small phone.

## Hosting

- [ ] Connect the repository to Cloudflare Workers (see [hosting.md](hosting.md)).
- [ ] Turn on preview builds, so each pull request gets a preview link.
- [ ] After the first deployment, check that suddenvalleysafecycling.org shows the site. The
      domain is set in `wrangler.jsonc`, so Cloudflare attaches it without a dashboard step.
- [x] Set `url` in `content/site.yaml` to the real address.
- [ ] Set up email forwarding so an address at the domain reaches the SVSC inbox.
- [ ] Create the deploy hook for the nightly rebuild and save it as the `CLOUDFLARE_DEPLOY_HOOK`
      secret.
- [x] Turn on branch protection for `main`: pull request required, checks must pass.
- [ ] Once a second person can approve changes, also require one approval on `main`.
- [ ] Set up sign-in for the editor at /admin: register the GitHub OAuth app and add
      `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` to the Worker (see
      [editor-setup.md](editor-setup.md)). Then save a test entry.
- [ ] Fill in `.github/CODEOWNERS` with the real team names.
- [ ] Turn on secret scanning with push protection, and Dependabot alerts.
- [ ] Move the Claude review to an account SVSC controls. Its `CLAUDE_CODE_OAUTH_TOKEN` secret
      starts out tied to one volunteer's Claude subscription.

## Going live

- [ ] `npm run check:launch` passes.
- [ ] Set `draft: false` in `content/site.yaml`.
- [ ] Set `workers_dev` to `false` in `wrangler.jsonc`, so the site has one public address.
- [ ] Add the site to Google Search Console and Bing Webmaster Tools and submit `sitemap.xml`.
- [ ] Ask SVCA, County Parks and WMBC whether they will link to the parking page.
