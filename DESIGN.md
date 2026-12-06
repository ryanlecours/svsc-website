---
name: Sudden Valley Safe Cycling
description: The kiosk at the trailhead. A green sign says who looks after this place, and the day's notices are pinned beside it.
colors:
  forest-950: "#14291c"
  forest-900: "#1b3a27"
  forest-800: "#254c32"
  forest-700: "#2f5d3a"
  forest-100: "#e2ecdd"
  cedar-900: "#4f2f1c"
  cedar-800: "#6b4129"
  cedar-700: "#8a5a3c"
  cedar-200: "#e4cfbb"
  cream-50: "#fcfaf4"
  cream-100: "#f6f1e7"
  cream-300: "#dccfb4"
  ink-900: "#1f2a24"
  ink-700: "#3a4a41"
  ink-500: "#5b6a61"
  sign-yellow: "#f2c230"
  here: "#b23a1f"
typography:
  display:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 1.4rem + 3.4vw, 3.6rem)"
    fontWeight: 820
    lineHeight: 1.04
    letterSpacing: "-0.018em"
  headline:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(1.7rem, 1.3rem + 1.6vw, 2.4rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 780
    lineHeight: 1.15
  lead:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 1.1rem + 0.5vw, 1.4rem)"
    lineHeight: 1.45
  body:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.125rem"
    lineHeight: 1.6
  meta:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "0.98rem"
  button:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 750
    lineHeight: 1.1
  plank:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(1.12rem, 1rem + 0.4vw, 1.28rem)"
    fontWeight: 750
    lineHeight: 1.15
  nav:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "1.04rem"
    fontWeight: 650
  label:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "0.86rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.09em"
  tag:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.05em"
  prose-heading:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(1.55rem, 1.3rem + 1vw, 2rem)"
    fontWeight: 790
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  road-notice:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1.2vw, 2rem)"
    fontWeight: 820
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  numeral:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 850
    lineHeight: 1.1
  home-headline:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(2.15rem, 1.25rem + 3.2vw, 3.3rem)"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-0.022em"
  home-headline-long:
    fontFamily: "Overpass, Arial Narrow, system-ui, sans-serif"
    fontSize: "2.9rem"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-0.022em"
rounded:
  paper: "2px"
  decal: "0.3rem"
  plate: "0.35rem"
  field: "0.45rem"
  button: "0.5rem"
  board: "0.6rem"
  sign: "1.1rem"
  pill: "999px"
spacing:
  gutter: "1rem"
  row: "1.5rem"
  section: "5rem"
  page-end: "6rem"
components:
  button-cream:
    backgroundColor: "{colors.cream-50}"
    textColor: "{colors.forest-900}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0.75rem 1.35rem 0.65rem"
    height: "3.1rem"
  button-green:
    backgroundColor: "{colors.forest-700}"
    textColor: "{colors.cream-50}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0.75rem 1.35rem 0.65rem"
    height: "3.1rem"
  button-green-hover:
    backgroundColor: "{colors.forest-800}"
  button-line:
    textColor: "{colors.cream-50}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0.75rem 1.35rem 0.65rem"
    height: "3.1rem"
  button-line-dark:
    textColor: "{colors.forest-900}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0.75rem 1.35rem 0.65rem"
    height: "3.1rem"
  button-line-dark-hover:
    backgroundColor: "{colors.forest-100}"
  signboard:
    backgroundColor: "{colors.forest-700}"
    textColor: "{colors.cream-50}"
    rounded: "{rounded.sign}"
    padding: "clamp(2rem, 1.2rem + 3.4vw, 3.75rem)"
  nameplate:
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "0.35rem 0.75rem 0.25rem"
  plank:
    backgroundColor: "{colors.cedar-800}"
    textColor: "{colors.cream-50}"
    typography: "{typography.plank}"
    padding: "0.75rem 3rem 0.6rem 1.5rem"
    height: "3.6rem"
  board:
    backgroundColor: "{colors.cedar-200}"
    rounded: "{rounded.board}"
    padding: "clamp(1.25rem, 0.8rem + 2vw, 2.25rem)"
  notice:
    backgroundColor: "{colors.cream-50}"
    textColor: "{colors.ink-900}"
    rounded: "{rounded.paper}"
    padding: "2.4rem 1.5rem 1.5rem"
  notice-yellow:
    backgroundColor: "{colors.sign-yellow}"
    textColor: "{colors.ink-900}"
    rounded: "{rounded.paper}"
    padding: "2.4rem 1.5rem 1.5rem"
  tag:
    typography: "{typography.tag}"
    rounded: "{rounded.decal}"
    padding: "0.28rem 0.6rem 0.18rem"
  tag-solid:
    backgroundColor: "{colors.forest-700}"
    textColor: "{colors.cream-50}"
  tag-ink:
    backgroundColor: "{colors.ink-900}"
    textColor: "{colors.cream-50}"
  nav-link:
    textColor: "{colors.ink-900}"
    typography: "{typography.nav}"
    height: "2.75rem"
  field:
    backgroundColor: "{colors.cream-50}"
    textColor: "{colors.ink-900}"
    rounded: "{rounded.field}"
    padding: "0.75rem 0.9rem"
  leaf:
    backgroundColor: "{colors.cream-50}"
    rounded: "{rounded.field}"
    width: "4.9rem"
---

# Design System: Sudden Valley Safe Cycling

## Overview

**Creative North Star: "The Trailhead Kiosk"**

The site is the kiosk at the trailhead. One sturdy green sign says who looks after this place. Brown arrow planks on a cedar post point the way. Cream paper notices hang from pins on a board, and news about the road is printed on safety yellow. Every surface is something you could find bolted, routed, painted or pinned at a real trailhead, and every color tells you who is talking or what kind of thing you are looking at.

It should feel like neighbors made it: sturdy, plain, a little hand-leveled. Planks rest a degree off level, notices hang slightly crooked, edges are thick like cut boards. It is not a mountain-bike brand, not an angry campaign, not a government form, and not a slick startup. It refuses the nonprofit page of a stock hero photo over three icon cards. There is one theme, a light one, chosen so the pages read well on a phone outdoors.

The system targets WCAG 2.2 Level AA. Meaning is never carried by color alone: tags always carry words, the route surface bar uses three patterns with the percentages written underneath, and the current page is marked with a dot, an underline and `aria-current` together.

**Key Characteristics:**
- Color is semantic. Green is SVSC speaking, brown points somewhere, cream is page and paper, yellow is road news and warnings, red is a mark, hatching means not settled yet.
- Signs are lettered in Overpass at heavy weights. Reading text is Atkinson Hyperlegible Next at 18px.
- Depth comes from thick board edges (a hard 4px offset in a darker shade), not from soft floating shadows.
- Lists are rows divided by dashed trail lines, not grids of cards.
- Light theme only. No maps ship today. Photos are SVSC's own, shown as pinned prints (`.photo`). Under the homepage signpost, one print fades between trail day and riding photos every six seconds (`.slideshow`). It has a pause button and arrows, waits while a mouse pointer is on it, pauses when someone reaches it by keyboard, and does not move on its own for people who ask for less motion.
- One authored animation: the three planks swing and settle on the signpost when the page opens. Reduced motion turns it off.

**Known gaps (state them, do not paper over them):**
- The "SVSC" plate in the header is a stand-in until the real logo file arrives.
- No maps exist yet. Photos live in `public/images/` at 3:2, in two sizes (1600 and 800 wide).

## Colors

Four painted materials (forest green, cedar brown, cream, dark green-black ink) plus two signal colors (road-sign yellow and a "you are here" red). Each one has a job.

### Primary
- **Forest Sign Green** (`forest-700`, #2f5d3a): the paint on SVSC's own signs. Signboards, the position panel, the closing band, primary buttons, solid tags, table heads, the calendar leaf's month strip, trail blazes and list bullets.
- **Deep Forest** (`forest-900`, #1b3a27): the footer ground, and the color of heading links and button text on cream.
- **Link Forest** (`forest-800`, #254c32): inline links in reading text, breadcrumb links, and the hover state of the green button.
- **Board Edge Green** (`forest-950`, #14291c): the cut edge under green and cream buttons and under the signboard, the bolt heads, and the focus halo on green.
- **Pale Forest Wash** (`forest-100`, #e2ecdd): the hover fill of the outlined button on cream.

### Secondary
- **Cedar Plank** (`cedar-800`, #6b4129): the arrow planks and the roof beam across the top of every page and the footer. Also the hover color of every text link on cream.
- **Cedar Post** (`cedar-700`, #8a5a3c): the signpost, the notice board's frame, dashed borders on editor notes and untranslated-page notes, the breadcrumb chevron and the finder arrow.
- **Cedar Shadow** (`cedar-900`, #4f2f1c): the cut edge under planks and the board, and the plank's bolt.
- **Corkboard Tan** (`cedar-200`, #e4cfbb): the face of the notice board, and the light stripe in the dirt-road pattern.

### Tertiary
- **Road-Sign Yellow** (`sign-yellow`, #f2c230): the paper for news about the road (the Gate 13 notice), warning placards on reading pages, and the draft banner. On green signs it is also the one emphasis ink: the second sentence of the home headline, list bullets and numerals, and link hover. It is the text selection color.
- **You Are Here Red** (`here`, #b23a1f): the dot beside the current nav item and the pins that hold notices. Marks only.

### Neutral
- **Page Cream** (`cream-100`, #f6f1e7): the page background.
- **Paper Cream** (`cream-50`, #fcfaf4): pinned notices, fields, the calendar leaf, table bodies, the cream button, and all text on green and brown.
- **Trail Line Cream** (`cream-300`, #dccfb4): every dashed divider.
- **Ink** (`ink-900`, #1f2a24): body text, headings on cream, hard borders on fields, placards, the calendar leaf and the surface bar, the ink tag, and the focus ring line.
- **Soft Ink** (`ink-700`, #3a4a41): secondary text: leads, summaries, dates, "last updated" lines.
- **Faint Ink** (`ink-500`, #5b6a61): the slash in the language switch and the paved segment of the surface bar. Not used for reading text.

### Named Rules
**The Who Is Speaking Rule.** When a surface is forest green, SVSC is speaking in its own voice: its sign, its position, its invitation. Facts, other organizations' decisions and neutral information sit on cream. Never paint a block green just to break up a page.

**The Brown Points Rule.** Cedar brown is wayfinding. A brown arrow plank is always a link to somewhere, and brown structure (post, beam, board frame) only holds things up. Brown never carries a message of its own.

**The Road Yellow Rule.** A yellow fill means news about the road or a warning. On cream pages yellow is never decoration. The only other place yellow appears is as emphasis lettering on a green sign.

**The Marks Only Rule.** The red is for the "you are here" dot and for pins. Never set text in it and never fill a surface with it.

**The Hatch Rule.** Faint diagonal hatching laid over a surface means "not settled yet": unverified, tentative, translation pending, to be confirmed, draft, or a to-do for editors. A hatched tag still says so in words. Do not hatch anything that is settled. (The solid two-tone cedar stripe inside the route surface bar is a different device: it is the map pattern for dirt road.)

## Typography

**Display Font:** Overpass (with "Arial Narrow", system-ui, sans-serif)
**Body Font:** Atkinson Hyperlegible Next (with "Atkinson Hyperlegible", system-ui, sans-serif)

**Character:** Overpass is drawn from US highway signage, so headings and labels read like lettering on a sign. Atkinson Hyperlegible Next was designed so letters are hard to confuse for low-vision readers, so it does all the reading. Both are self-hosted through `next/font` with `display: swap`; no visitor's browser contacts a font service.

### Hierarchy
- **Display** (820, `clamp(2.2rem, 1.4rem + 3.4vw, 3.6rem)`, line-height 1.04, tracking -0.018em): the page title on every reading page, held to about 20 characters per line. The home sign's headline is the same voice at a similar size (800, `clamp(2.15rem, 1.25rem + 3.2vw, 3.3rem)`, 1.03, -0.022em), capped at 2.9rem on wide screens when the headline runs past about 60 characters, as it does in Spanish.
- **Headline** (800, `clamp(1.7rem, 1.3rem + 1.6vw, 2.4rem)`, line-height 1.1, tracking -0.012em): section titles. Headings inside Markdown prose step down to 790 at `clamp(1.55rem, 1.3rem + 1vw, 2rem)` for h2 and 730 at 1.3rem for h3.
- **Title** (780, 1.35rem, line-height 1.15): the heading on a pinned notice. Row titles in lists sit in the same band, 1.3rem to 1.4rem at 800. The yellow road notice's heading is larger: 820 at `clamp(1.5rem, 1.2rem + 1.2vw, 2rem)`.
- **Lead** (`clamp(1.2rem, 1.1rem + 0.5vw, 1.4rem)`, line-height 1.45, Soft Ink, max 44rem): the one or two sentences under a page or section title.
- **Body** (1.125rem, line-height 1.6): all reading text. Prose is capped at 68ch. Links in prose are 600 weight and underlined; strong text is 700.
- **Meta** (0.98rem, Soft Ink): dates, "last updated", captions under the surface bar, footer small print. This is the smallest reading size.
- **Label** (Overpass 700, 0.86rem, tracking 0.09em, uppercase): the name plate at the top of a sign. Tags are the same voice at 0.82rem with 0.05em tracking; the calendar leaf's month is 0.84rem at 750 with 0.08em.
- **UI lettering** (Overpass): buttons 750 at 1.08rem, planks 750 at `clamp(1.12rem, 1rem + 0.4vw, 1.28rem)`, nav links 650 at 1.04rem.

### Named Rules
**The Sign And Page Rule.** If it is lettered on a sign (headings, buttons, planks, nav, tags, plates, dates on the leaf), it is Overpass at 650 or heavier. If it is meant to be read, it is Atkinson. Do not set paragraphs in Overpass or headings in Atkinson.

**The Small Caps Stay Small Rule.** Uppercase with open tracking is only for the small plates: name plate, tags, the leaf's month. Headings, buttons and planks are sentence case.

**The Low Bottom Rule.** Every Overpass label carries about 0.1rem less padding below than above (button `0.75rem 1.35rem 0.65rem`, tag `0.28rem 0.6rem 0.18rem`, name plate `0.35rem 0.75rem 0.25rem`), so the lettering sits centered to the eye. Keep that offset on any new label.

## Layout

One centered column: `min(100% - 2rem, 74rem)`, which leaves a 1rem gutter on each side on phones. Inside it, reading content is left-aligned and held to narrow measures: prose at 68ch, leads at 44rem, most blocks at 46rem or 52rem. Pages are not centered text.

- **Page frame.** A cedar roof beam (0.55rem tall) runs across the top of every page. Under it sit the language switch, then the brand and the navigation. The footer is a Deep Forest band that opens with the same beam. `body` is a flex column so the footer stays at the bottom.
- **Home staging.** First the sign and the signpost side by side (a `1.65fr 1fr` grid from 64rem up, stacked below that). Then the notice board, a six-column grid from 48rem up where the yellow road notice spans four columns and the other papers span two or three. Then projects as rows. Then a full-width green closing band.
- **Reading pages.** Breadcrumb, Display title, Lead, an optional "last updated" line, then content. Sections end with 6rem of bottom space; home sections with 5rem (more on wide screens).
- **Rows, not cards.** Lists of projects, events, updates, contacts and questions are rows separated by 3px dashed trail lines with 1.5rem of padding. A trail blaze (a small upright green bar) can lead a row.
- **Breakpoints.** Tailwind's defaults: 40rem, 48rem and 64rem. The main navigation collapses below 64rem into one outlined "menu" button that opens the same list underneath, under a dashed line. Notice tilts and the middle plank's indent only apply from 48rem up.
- **Tap targets.** Nav links and the language link have a 2.75rem (44px) minimum height. Buttons are at least 3.1rem tall. Planks and finder rows are at least 3.6rem.
- **Anchors.** Any element with an id gets a 1.5rem scroll margin.
- **Print.** Header, footer, beam, draft banner and skip link are hidden. The background is white, body text is 11pt, shadows are removed, and external links print their address after the link text.

## Elevation & Depth

Depth is physical and shallow. Things here are boards, not floating panels. The main device is a hard, unblurred offset in a darker shade of the same material, which reads as the thickness of a cut board. Soft shadow appears in only two places, both for something that hangs in front of a surface: under the big signboard and under pinned paper. Nothing uses blur, glass or stacked translucent layers.

### Shadow Vocabulary
- **Board edge, green** (`box-shadow: 0 4px 0 #14291c`): green and cream buttons and the signboard. Buttons rise 2px on hover (edge grows to 6px) and press down 3px on active (edge shrinks to 1px).
- **Board edge, cedar** (`0 4px 0 #4f2f1c`): the notice board frame; planks get the same edge as a `drop-shadow` so it follows the arrow shape.
- **Board edge, ink** (`0 4px 0 #1f2a24`, or `0 3px 0` on the calendar leaf): posted placards and the leaf.
- **Hung sign** (`0 26px 44px -26px rgb(20 41 28 / 0.6)`, with the green board edge): the signboard's soft ground shadow.
- **Pinned paper** (`0 1px 0 rgb(31 42 36 / 0.1), 0 14px 20px -14px rgb(31 42 36 / 0.55)`): notices on the board.
- **Board recess** (`inset 0 3px 10px rgb(79 47 28 / 0.25)`): the inside of the notice board, so papers sit below the frame.
- **Plank cast** (`drop-shadow(0 12px 10px rgb(79 47 28 / 0.25))`): the soft shadow a plank throws, paired with its cedar edge.

### Named Rules
**The Thick Board Rule.** If a thing is a board or a plate, it gets a hard offset edge in the darker shade of its own material, never a soft glow. If a thing is flat text on the page, it gets nothing.

**The Hanging Things Rule.** Soft shadow is only for objects that hang in front of something: the sign and pinned paper. Do not add soft shadows to rows, sections or buttons.

## Shapes

Corners follow the material. Paper is nearly square (2px). Decals and plates are slightly eased (0.3rem to 0.35rem). Fields and the calendar leaf are 0.45rem, buttons and tables 0.5rem, the board and header plate 0.6rem. Only the routed signboard is generously rounded (1.1rem), with its inset line at 0.6rem. The surface bar is a full pill. Posted placards have square corners.

Recurring forms, each with a meaning:
- **The routed line and bolts.** A signboard carries a 2px cream line (50% opacity) inset 0.65rem from its edge and a bolt in each corner. This is what makes a green block a sign instead of a colored box.
- **The arrow plank.** A rectangle clipped to a point on the right (the point is 1.8rem deep). Used only for links.
- **Dashed lines are trails.** Every divider is a 3px dashed line in Trail Line Cream. Table rows use a 2px dash. There are no solid hairline dividers on cream; the only solid rule is the faint cream line above the footer's small print.
- **The blaze.** A small upright bar (0.5rem by 1.05rem, 0.14rem corners) in sign green, like a painted mark on a tree. It leads rows and is the bullet in prose lists.
- **Pins.** A 0.85rem round pin at the top center of every notice: red on cream paper, dark ink on yellow paper.
- **The "you are here" dot.** A 0.55rem red dot with a cream gap and a red ring.
- **Hand-leveled angles.** Planks rest at -1.1deg, 0.8deg and -0.5deg. Notices tilt -0.7deg or 0.6deg from 48rem up. Nothing else rotates.
- **Borders are 2px.** Tags, name plates, fields, placards, the leaf, the surface bar and tables all use a 2px line.
- **Material marks are drawn, not imported.** Wood grain (faint 1px lines every 7px), corkboard dots, hatching, bolts and pins are drawn with CSS repeating and radial gradients. This is the system's only use of gradients.

## Components

### Buttons
Sturdy painted plates that press like a real switch.
- **Shape:** eased corners (0.5rem), at least 3.1rem tall, padding `0.75rem 1.35rem 0.65rem`, Overpass 750 at 1.08rem, 2px border (transparent on filled buttons).
- **Cream (primary on green):** Paper Cream fill, Deep Forest text, green board edge. The main action on a signboard or the closing band.
- **Green (primary on cream):** Sign Green fill, Paper Cream text, green board edge. Darkens to Link Forest on hover. The "Get involved" button in the header and the main action on paper.
- **Line (secondary on green):** 2px outline in the current text color, no fill. Hover adds a 14% cream wash.
- **Line dark (secondary on cream):** 2px Sign Green outline, Deep Forest text. Hover fills with Pale Forest Wash. Also the menu button on narrow screens.
- **Hover / Active:** filled buttons rise 2px, then press 3px; 0.16s on the settle curve `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Disabled:** 55% opacity and a not-allowed cursor, for `:disabled` and `aria-disabled="true"`.
- **Text link with arrow ("more"):** Overpass 750, Deep Forest, 2px underline, followed by an arrow that slides 0.3rem on hover while the text turns Cedar Plank. Cream on green.

### Tags
Small decals. Always words, never color alone.
- **Style:** Overpass 700, 0.82rem, uppercase, 0.05em tracking, 2px border in the current color, 0.3rem corners, padding `0.28rem 0.6rem 0.18rem`.
- **Line:** outline only. The default.
- **Solid:** Sign Green fill with cream text. A settled status, such as a verified parking spot or an active project.
- **Ink:** Ink fill with cream text. The label on the yellow road notice.
- **Hatch:** outline plus faint diagonal hatching, and it may wrap. Not settled yet: unverified, tentative, translation pending, to confirm.

### Signboard and name plate
SVSC's own voice.
- **Signboard:** Sign Green with faint grain, Paper Cream text, 1.1rem corners, padding `clamp(2rem, 1.2rem + 3.4vw, 3.75rem)`, the routed line and four bolts, a green board edge and the hung-sign shadow. Used for the home sign, SVSC's position panel on the Gate 13 page, and the not-found page.
- **Name plate:** a small outlined uppercase plate (Label type, 2px border, 0.35rem corners) at the top of a sign. Once per sign, not once per section.
- **On green:** links are cream, link hover and list bullets are yellow, and the focus ring inverts.

### Signpost and planks
Brown wood that points somewhere.
- **Signpost:** a cedar post (1.15rem wide, set 2.1rem from the left) with planks stacked 1rem apart. The home page uses it for three planks answering park, bus and trails.
- **Plank:** Cedar Plank with faint grain, cream Overpass 750 lettering, at least 3.6rem tall, clipped to an arrow, with a bolt where it meets the post and a cedar edge beneath. Hover slides it 0.45rem toward its point.
- **Solo plank:** the same plank without the bolt, for a plank used away from a post.
- **Motion:** when the page opens, each plank swings from 5deg under its resting angle, overshoots by 1.2deg and settles (0.9s on the settle curve, staggered by 0.08s). This is the site's one authored animation and it only runs when the visitor has not asked for reduced motion.

### Notice board and notices
The day's news, pinned up.
- **Board:** Corkboard Tan with a fine dot texture, a 0.7rem Cedar Post frame, 0.6rem corners, a recess shadow inside and a cedar edge below.
- **Notice:** Paper Cream, 2px corners, padding `2.4rem 1.5rem 1.5rem` (the extra top room is for the pin), pinned-paper shadow, red pin, slight tilt on wide screens.
- **Yellow notice:** the same paper in Road-Sign Yellow with a dark pin and a larger heading. For news about the road only.

### Posted placard
A flat printed sign on a reading page: a 2px Ink border, square corners, an Ink board edge (`0 4px 0`), on Road-Sign Yellow for warnings and key road facts or on Paper Cream for a neutral call to action. It is composed from utilities in three views today and has no class of its own yet.

### Navigation
- **Brand:** a 3.1rem green plate reading "SVSC" (a stand-in for the logo) beside the full name in Overpass 800 on two lines.
- **Nav links:** Overpass 650 at 1.04rem in Ink, 2.75rem minimum height, no underline at rest. Hover adds a 3px Cedar Post underline. The current page gets a 3px Sign Green underline and the red "you are here" dot, with `aria-current="page"`.
- **Language switch:** "English / Español" above the brand row. The current language is plain Ink text; the other is an underlined Link Forest link.
- **Narrow screens:** below 64rem the links move into a list opened by a line-dark menu button. Escape closes it.
- **Breadcrumbs:** Overpass 600 at 0.98rem, underlined Link Forest links, cedar chevrons, the current page in Soft Ink.
- **Footer:** Deep Forest with cream text; links are underlined and turn yellow on hover.
- **Skip link:** an Ink plate with cream text that appears at the top left on focus.

### Inputs
- **Field:** Paper Cream, 2px Ink border, 0.45rem corners, padding `0.75rem 0.9rem`, inherits body type. The border turns Sign Green on hover. Focus uses the global focus ring.
- **Checkbox:** 1.5rem square with a Sign Green accent color, inside a label that is clickable as a whole.
- **Step number:** a 2.25rem Sign Green circle with a cream Overpass numeral, used to number the steps of the email composer.

### Rows, finder and tables
- **Rows:** list items divided by 3px dashed trail lines, 1.5rem padding, a closing dash after the last item.
- **Finder:** native `details` rows. The summary is Overpass 750 at `clamp(1.15rem, 1.05rem + 0.4vw, 1.35rem)`, at least 3.6rem tall, with a cedar arrow that turns 90deg when open.
- **Tables:** wrapped in a scrollable frame with a 2px Sign Green border and 0.5rem corners. Head cells are Sign Green with cream Overpass 750. Body rows are divided by 2px dashes.
- **Prose lists:** bullets are blazes; ordered numerals are Overpass 800 in Link Forest.

### Calendar leaf
A tear-off date: 4.9rem wide, Paper Cream, 2px Ink border, 0.45rem corners, Ink edge (`0 3px 0`). Month on a Sign Green strip in uppercase, the day at 2rem Overpass 850, the year below. It is decorative (`aria-hidden`); the full date is always written beside it.

### Surface bar
How much of a route is trail, dirt road and pavement. A 0.95rem pill with a 2px Ink border, split into three patterns: solid Sign Green for trail, diagonal cedar stripes for dirt road, cream dots on Faint Ink for pavement. The bar is `aria-hidden` and the same percentages are written in words underneath.

### Editor notes and draft banner
- **To-do note:** a 2px dashed Cedar Post border with faint cedar hatching, shown only while the site is a draft.
- **Draft banner:** a Road-Sign Yellow strip with broad hatching across the top of every page while the site is a draft.

### Share image
The picture shown when a link to the site is posted. It is drawn at build time (`src/app/og/`), one per page per language, at 1200 by 630: the Sign Green board on the cream page with the routed cream line and four bolts, the name plate, the page title in Overpass 800 (58px to 100px, by length), and a one-line tagline in Road-Sign Yellow. On the home image the second sentence of the headline is yellow and the tagline is cream.

### Printed parking guide
The Where can I park? page prints as one sheet, on US Letter or A4: dark ink on plain paper, Overpass for the title and the table headings, a ruled table of every parking spot and route, and a QR code back to the live page. It is the one place the system leaves its colors behind, apart from a pale green tint (`--color-forest-100`) on the table head. Sizes are in points (9pt body, 22pt title). The screen layout is hidden in print and the guide is hidden on screen.

### Focus
One ring for everything: a 3px Ink outline offset 3px with a 3px Paper Cream halo, so it shows on cream, green and brown. Inside a signboard or any green band it inverts to a cream line with a Board Edge Green halo.

## Do's and Don'ts

### Do:
- **Do** use forest green only where SVSC itself is speaking: its signs, its position, its invitation, its primary buttons.
- **Do** make every brown arrow plank a link, and point it at one clear destination.
- **Do** keep yellow fills for road news and warnings, with Ink text on them.
- **Do** put words on every tag and write the numbers under every chart or bar. Color and pattern support the words; they never replace them.
- **Do** use the hatch for anything unverified, tentative, pending or to be confirmed, and remove it the day the thing is settled.
- **Do** give boards and plates a hard 4px edge in the darker shade of their own material.
- **Do** divide lists with 3px dashed trail lines and lead rows with a blaze.
- **Do** keep body text at 1.125rem with a 1.6 line height, and keep reading text at 0.98rem or larger.
- **Do** keep nav links at 2.75rem minimum height and buttons at 3.1rem.
- **Do** keep the two-tone focus ring on every interactive element, inverted on green.
- **Do** wrap any new motion in `prefers-reduced-motion: no-preference`, and keep hover transitions between 0.16s and 0.25s on the settle curve.
- **Do** say plainly that the header plate is a stand-in until the logo file arrives.

### Don't:
- **Don't** use photos as decoration, and don't add a stock hero photo. Use SVSC's own photos, each with a description, and only ones where nobody can be recognized unless they have agreed.
- **Don't** build grids of icon cards. Use rows, notices or a signpost.
- **Don't** use color-fade gradients, gradient text, glass or blur. CSS gradients are only for drawing grain, hatching, dots, bolts and pins.
- **Don't** add a dark theme. The site is light only, for reading outdoors on a phone.
- **Don't** set text in the "you are here" red or fill a surface with it.
- **Don't** use yellow as decoration on cream pages.
- **Don't** add a second authored animation. The planks settling is the one.
- **Don't** add soft shadows to rows, sections or buttons.
- **Don't** make it look like a mountain-bike brand, a protest poster, a government form or a polished startup. It should feel like neighbors made it.
- **Don't** borrow another organization's branding as a visual shortcut. SVSC has its own identity.
- **Don't** set uppercase tracked lettering on anything larger than a tag or name plate.
