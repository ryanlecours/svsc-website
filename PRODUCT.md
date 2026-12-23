# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** Sudden Valley neighbors and people curious about recreation in Sudden Valley. They do not know SVSC's history or its shorthand. Their first job on the site is to get to know SVSC: what it is, what it works on, and how to join in. (Confirmed 2026-11-24.)

**Also served:**

- Trail users who need to know where they can park and how to reach Galbraith Mountain and Lookout Mountain from there.
- Neighbors and trail users who want to understand the Lake Louise Road parking change at Gate 13 and weigh in.
- Spanish-speaking neighbors.
- SVSC members who edit the site. They are comfortable with GitHub and work through pull requests.

## Product Purpose

The site helps a first-time visitor:

1. Understand what SVSC is and what it works on.
2. Find current, reliable information about parking, transit, trails, and access.
3. Understand the Lake Louise Road crossing and access issues at Gate 13.
4. Reach the right organization or public official without having to know the local system.
5. Find a way to participate, give feedback, volunteer, or stay informed.

Success is a neighbor who arrives knowing nothing about SVSC and leaves knowing who it is, what is happening now, and one way to take part.

## Positioning

Sudden Valley Safe Cycling (SVSC) is a local volunteer group focused on safe cycling and recreation on the roads and trails in and around Sudden Valley. It works on both roads (for example Lake Louise Road) and trails. Copy should present both as ongoing, open-ended focuses, without a "then vs now" story, and not read as a trails-only group. (Asked for by a member, 2026-12-10.) It sets its own priorities and speaks for itself. Some volunteers are also members of the Whatcom Mountain Bike Coalition (WMBC), but SVSC is not WMBC. What a neighboring organization could not copy: this is neighbors' own sourced, dated, verified information about their own valley.

## Operating Context

- Read on phones at a trailhead or in a parked car, and at home by neighbors following a link from Facebook or Instagram.
- A public GitHub repository. Members propose changes as pull requests; a reviewer approves; the site rebuilds.
- Hosted on Cloudflare Workers as static files. No server renders pages.
- The site's address is suddenvalleysafecycling.org, registered at Cloudflare.
- Whatcom County's options for Lake Louise Road are due April 1, 2027. The first public version should be live well before then.

## Capabilities and Constraints

- Every page is pre-built static HTML. Content lives in Markdown and YAML files under `content/`.
- English at `/`, Spanish at `/es/`. Spanish translations are marked pending until a fluent speaker reviews them.
- Phase 1 pages: Home, Gate 13, Take action, Plan a Visit, Where can I park?, Projects, Calendar, Resources and Contacts, About, FAQ, Get Involved, Updates, Privacy, Accessibility.
- Later phases: Timeline, Friends of SVSC, work-party archive, polls, printable parking guide, interactive map, campaign donations.
- Donation tools stay switched off until SVSC confirms who receives the funds, how they are managed, what happens if a campaign misses or exceeds its goal, and whether a fiscal sponsor is involved. Nothing may imply a donation is tax-deductible unless that is confirmed.
- Nothing personal is stored in the repository or on the site: no subscriber lists, no private contact details, no photos of identifiable people without recorded consent.
- Terminology: "Gate 13" and "Gate 9" are local shorthand and must be explained on first use. Use official place names: Lookout Mountain Forest Preserve, Stimpson Family Nature Reserve.

**Undecided (do not invent):** whether SVSC is a registered organization; the email service and postal address for the mailing list; which projects get pages and each project's status; the meaning of Gate 13 and Gate 9 in SVSC's own words.

## Brand Commitments

- **Name:** Sudden Valley Safe Cycling, shortened to SVSC after first use.
- **Independent identity:** its own name, mission, contact channels, and project descriptions. Never use WMBC branding as a visual shortcut. When WMBC or another organization is involved in a project, name its specific role, with permission.
- **Voice:** useful, welcoming, informative, and lighthearted. Humor is warm and occasional. Safety instructions and important facts come first. Plain language at about a grade 8 reading level. Abbreviations are spelled out on first use. No em dashes in copy.
- **Facts and positions are kept apart.** Official decisions, observations, proposals, and SVSC's own position are labeled as what they are.
- **Must not feel like** (confirmed 2026-11-24): a mountain-bike brand, an angry campaign, a government site, or a slick startup. It should feel like neighbors made it.
- **Assets:** SVSC has a logo (`public/logo-mark.svg`, `public/logo-wide.svg`) and photos of its trail days and trails, supplied by the project lead on 2026-12-06. The photos are by Eric Ashley Photography, shared with SVSC for its use and credited in the footer. The project lead confirmed on 2026-12-06 that the trail day volunteers and riders shown in the photos have agreed to appear. A photo of anyone else who can be recognized needs that person's yes first, or a parent's yes for children. No photo of children is on the site yet. It has no set brand colors.
- **Pinned visual direction** (chosen by the project lead 2026-11-24): "trailhead kiosk". Forest green, cedar brown, cream, dark ink. Headings in Overpass, body text in Atkinson Hyperlegible. Light theme only. A few real SVSC photos, shown as pinned prints; never stock photos.

## Evidence on Hand

- `Website Content.docx` (SVSC): the Gate 13 story, SVSC's position, five parking and route options with Trailforks links, an email script, and links to the Bellingham Herald, the County Council meeting video, and SVCA rules.
- `website plan snippet` (SVSC): the site plan, page list, principles, and one written FAQ answer.
- Route figures come from Trailforks route screenshots dated November 16, 2026.

**Absent, never to be fabricated:** testimonials, member or user counts, verified parking permissions, project statuses, photos, staff, board or officer names. SVSC has no formal board or officers (confirmed 2026-12-10), so never describe one. The two votes, the motion wording and the County record link on the Gate 13 page were checked against the November 10 minutes by Ryan LeCours on 2026-12-10.

## Product Principles

1. **Written for someone who knows nothing.** No insider shorthand, no assumed history.
2. **Sourced and dated, or not published.** Parking guidance links the owner's published rules, shows when the list was last updated, and tells people to follow posted signs. (SVSC decided on 2026-12-23 that each location does not need its own "verified" label.) Estimates are labeled as estimates.
3. **Facts first, position labeled.** A neutral reader can trust the top of every page.
4. **Send people to the right door.** Point to the responsible organization. SVSC helps route questions; it does not speak for others.
5. **Built to outlast any one volunteer.** Plain files, plain guides, shared ownership.

## Accessibility & Inclusion

- Build toward WCAG 2.2 Level AA.
- Navigation, forms, the calendar, polls, and maps usable by keyboard and screen reader.
- Strong contrast, visible keyboard focus, readable text, and layouts that work when zoomed or on a phone.
- Photos carry meaningful descriptions. Maps carry a written equivalent of their routes and locations. Color is never the only signal.
- Videos are captioned with transcripts. Nothing autoplays.
- Key pages, forms, event details, safety instructions, and action tools are available in Spanish, reviewed by a fluent speaker and kept current.
