# How to update the site

This guide is for SVSC members who want to change what the site says. You need a free GitHub
account and nothing else. You will not break anything: every change is checked automatically and
looked at by a second person before it goes live.

## How a change reaches the site

1. You edit a file in the `content/` folder, in your browser.
2. GitHub opens a **pull request**. That is a proposed change that others can see and comment on.
3. Automatic checks run. If something is wrong (a missing date, a misspelled status), the check
   fails with a message that names the file and the problem. Fix it and the checks run again.
4. The pull request gets a **preview link**: a private copy of the site with your change in it.
   Look at it.
5. Claude, an AI assistant, reads the change and leaves a comment with notes. Treat them as
   suggestions from a careful reader. It can be wrong, and it does not decide anything.
6. A reviewer approves, the change is merged, and the live site rebuilds within a few minutes.

## How to edit a file in the browser

1. Open the file on GitHub, for example `content/parking.yaml`.
2. Click the pencil icon ("Edit this file").
3. Make your change.
4. Click **Commit changes**, write a short description of what you changed, choose
   **Create a new branch for this commit and start a pull request**, and click **Propose changes**.
5. On the next screen click **Create pull request**.

## Two kinds of files

| Kind | Used for | Looks like |
| --- | --- | --- |
| **YAML** (`.yaml`) | Lists and short entries: events, parking, resources, FAQ. | `name: value` lines. Spacing at the start of a line matters, so copy an existing entry and change it. |
| **Markdown** (`.md`) | Long pages: Gate 13, About, updates, projects. | Ordinary text. `## A heading`, `- a bullet`, `[link text](https://address)`. The block between the `---` lines at the top holds the title and dates. |

**Dates are always written `YYYY-MM-DD`**, for example `2027-04-01`. Times use a 24-hour clock,
for example `18:30`.

## English and Spanish

- In YAML files the two languages sit side by side:

  ```yaml
  title:
    en: County options for Lake Louise Road are due
    es: Vence el plazo del Condado para presentar opciones sobre Lake Louise Road
  ```

- Long pages come in pairs: `gate-13.en.md` and `gate-13.es.md`.
- If you change English text and cannot write the Spanish, say so in your pull request. Do not
  leave old Spanish in place without telling anyone. The check warns when a Spanish page is older
  than its English original.
- A Spanish page marked `translation: pending` shows a "pending review" tag until a fluent speaker
  has checked it. After the review, change it to `translation: reviewed`.

## The easy way: the editor

To post an update or add an event, you do not need to touch any files. Open
[suddenvalleysafecycling.org/admin](https://suddenvalleysafecycling.org/admin/), click **Login with
GitHub**, pick **Updates** or **Events**, and click **New**. Fill in the boxes (English on the
left, Spanish on the right if you can) and click **Save**. The editor opens the pull request for
you, and the steps above happen as usual. You can come back to your entry under **Workflow**.

If you leave the Spanish side empty, the Spanish site shows the English until someone translates
it. [docs/editor-setup.md](docs/editor-setup.md) has the details.

## Recipes

### Add an event

The quickest way is the editor (see above). To do it by hand:

1. In `content/events/`, open an existing event and copy its contents.
2. Create a new file in the same folder. Name it with the date first, then a few words:
   `2027-02-14-work-party-rufus-creek.yaml`.
3. Paste and change the details:

   ```yaml
   title:
     en: Work party on Rufus Creek
     es: Jornada de trabajo en Rufus Creek
   kind: work-party # work-party, svsc-meeting, public-meeting, deadline or community
   date: 2027-02-14
   startTime: "09:00" # leave both times out for an all-day event
   endTime: "12:00"
   place:
     en: Meet at the Lookout Mountain trailhead lot
     es: Nos vemos en el estacionamiento de Lookout Mountain
   purpose:
     en: Clearing drains and brushing the lower trail.
     es: Limpieza de drenajes y poda del sendero bajo.
   howToTakePart:
     en: Bring gloves, water and sturdy shoes. Tools are provided.
     es: Trae guantes, agua y calzado resistente. Las herramientas se prestan.
   tentative: false # true shows a "Tentative" tag
   cancelled: false # true keeps it on the calendar, marked "Cancelled"
   ```

Past events move to the archive on their own. You do not need to delete them.

### Post an update

The quickest way is the editor (see above). To do it by hand:

1. In `content/updates/`, copy an existing `.en.md` file.
2. Name the new file with the date first: `2027-01-20-county-parks-meeting.en.md`.
3. Fill in the block at the top (title, date, a one-sentence summary, source links) and write the
   update underneath. **Every update needs at least one source link.**
4. If you can, add the Spanish twin with the same name ending in `.es.md` and
   `translation: pending`. A Spanish update shows a "pending review" tag until it says
   `translation: reviewed`.

### Mark a parking spot as verified

Parking guidance must be checked by a person before the site vouches for it.

1. Open `content/parking.yaml` and find the location.
2. Change its `verification` block:

   ```yaml
   verification:
     status: verified
     date: 2027-01-15 # the day you checked
     by: Jane D. # your name, or a role such as "SVSC steering committee"
   ```

3. Update the `updated:` date at the top of the file.

Re-check every location about every three months. If you find that a rule has changed, change the
`note` and set the status back to `to-confirm` until someone has confirmed the new rule.

### Change a project's status

Open the project's file in `content/projects/` and change `status:` to one of: `idea`, `proposed`,
`being-studied`, `funded`, `in-progress`, `complete`. Update the `updated:` date too.

Be careful with these words. An idea or a proposal is not a promise, and the site should never
suggest that it is.

### Add a project page

Copy an existing file in `content/projects/`. Answer the same six questions on every project page:
What is proposed or happening? Where is it? What is its current status? Who is responsible or
involved? What can the public do? Where can I read more?

### Add a photo

1. Pick a photo where nobody can be recognized (people seen from behind or far away, hands, tools,
   the trail itself). If a face can be recognized, get that person's yes first, or a parent's yes
   for a child.
2. Make it small before you upload it: 1600 pixels wide and 1067 tall (a 3:2 shape), saved as a
   JPG, plus a second copy 800 wide whose name ends in `-800`. For example `trail-day.jpg` and
   `trail-day-800.jpg`. Use lowercase letters, numbers and hyphens in the name. Saving a fresh
   copy this way also removes the hidden location data that phones add. The photo app on most
   computers can do this (Preview on a Mac, Photos on Windows). If you get stuck, do not upload
   the original. Write to svsafecycling@gmail.com and someone will resize it for you.
3. Upload both files to `public/images/`.
4. In a page (a `.md` file), put the photo on a line of its own:

   ```markdown
   ![What the photo shows, for someone who cannot see it.](/images/trail-day.jpg "A short caption.")
   ```

   Write the description and caption in the page's language. The homepage photos are listed in
   `content/home.yaml` instead, with an English and a Spanish line for each: `slideshow` is the
   fading set under the signpost, and `photos` is the row near the bottom.

Do not upload original, full-size photos. Keep those somewhere else.

### Leave a note for other editors

Start a quoted line with `TODO:` and it becomes a visible "to do" note on the draft site. These
notes are hidden once the site is live, and the launch check will not pass while any remain.

```markdown
> TODO: Confirm the meeting time with the County before this goes out.
```

### Hide something until it is ready

Add `draft: true` to an event, update, project, FAQ item or glossary term. It will not appear on
the site until you remove that line.

## How to write for this site

- **Write for a neighbor who knows nothing about SVSC.** No insider shorthand. Explain "Gate 13"
  the first time it appears on a page. Spell out an abbreviation the first time, then use it:
  "Sudden Valley Community Association (SVCA)".
- **Facts first.** Say what was decided, by whom, and when, and link the source. Keep SVSC's
  opinion in the sections marked as SVSC's position.
- **Say what is confirmed and what is not.** "The County is considering" and "The County has
  decided" are different sentences.
- **Label estimates as estimates**, and give the source and date for any number.
- **Keep it plain and short.** Aim for words a 13-year-old would know.
- **Be warm.** A little humor is welcome, but never in safety or parking instructions.
- **Use official place names**: Lookout Mountain Forest Preserve, Stimpson Family Nature Reserve.
- **Do not speak for other organizations.** Describe what they do and link to them.
- **Do not use the WMBC logo or name as shorthand for SVSC.** When WMBC or anyone else is involved
  in a project, name their specific role, with their permission.

## Never put these in the repository

This repository is public and its history is permanent.

- Subscriber lists, or anyone's private phone number, address or email.
- Private email threads, or drafts about talks that are still in progress.
- Passwords, keys or tokens.
- Photos of identifiable people without their consent (a parent or guardian for children). When
  photos are added, each one needs a description for people who cannot see it.

## Stuck?

Open an issue on GitHub, or write to svsafecycling@gmail.com. Nobody was born knowing YAML.
