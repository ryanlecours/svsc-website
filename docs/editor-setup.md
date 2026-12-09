# The editor at /admin

Volunteers can post updates and add events at
[suddenvalleysafecycling.org/admin](https://suddenvalleysafecycling.org/admin/), in a form, with no
files to copy and no YAML to get right. The editor is [Decap CMS](https://decapcms.org/), a free,
open-source editor that saves its work as ordinary files in this repository.

## How it works

1. A volunteer opens `/admin/` and clicks **Login with GitHub**. They need a free GitHub account.
2. They pick **Updates** or **Events**, click **New**, and fill in the form. English is on the left,
   Spanish on the right.
3. **Save** turns their work into a pull request, with a branch named `cms/updates/...` or
   `cms/events/...`. The usual checks, preview link and Claude review run on it.
4. In the editor's **Workflow** tab, the entry moves through **Drafts**, **In review** and
   **Ready**. Those columns are labels on the pull request.
5. **Publish** in the editor merges the pull request. GitHub's rules for `main` still apply, so it
   only works once the checks pass (and, once it is turned on, once someone has approved it).
   A reviewer can also merge on GitHub as usual.

The editor writes the same files a person would write by hand, so everything in
[CONTRIBUTING.md](../CONTRIBUTING.md) still applies. Two things are specific to the editor:

- **Spanish.** The editor always saves a Spanish file next to the English one. If nobody wrote the
  Spanish, that file has no title and no text, and the site ignores it and shows the English.
  A Spanish update shows a "pending review" tag until a fluent speaker sets **Spanish review** to
  **reviewed** (the file then says `translation: reviewed`).
- **Empty boxes.** A box someone typed in and then cleared is saved as `""`. The site treats that
  the same as a box nobody touched.

The editor's settings are in `public/admin/config.yml`. If a field is added or renamed in
`src/lib/content/schemas.ts`, change it there too.

### Who can use it

- **People with write access** to the repository get their branch and pull request in the
  repository itself.
- **Anyone else with a GitHub account** can still propose a change. The first time, the editor
  offers to make a copy (a "fork") of the repository under their account, and opens the pull
  request from it. GitHub asks a maintainer to approve running the checks for a first-time
  contributor, and the Claude review does not run for these.

### Sign-in

GitHub sign-in needs a small piece of server code, which runs on the same Cloudflare Worker as the
site: `worker/index.ts`, reached only at addresses under `/oauth/` (see `run_worker_first` in
`wrangler.jsonc`). It trades GitHub's one-time code for a token and hands the token to the
volunteer's browser. It stores nothing.

When GitHub asks a volunteer to allow access, it asks for permission to change **public
repositories**. GitHub has no narrower choice for this kind of sign-in, so in principle the token
could change any public repository that volunteer can already change, not just this one. The
editor only uses it on this repository, and the token lives only in that browser. Signing out of
the editor forgets it, and a volunteer can remove the access at any time under GitHub
**Settings**, **Applications**, **Authorized OAuth Apps**.

Sign-in only works on the address registered with GitHub (below), so not on preview links or the
`workers.dev` address. Preview links still show the site; just use the main address to edit.

## One-time setup

### 1. Register the editor with GitHub

1. Go to GitHub **Settings**, **Developer settings**, **OAuth Apps**, **New OAuth App**. Once the
   SVSC GitHub organization exists, make it there instead (the organization's **Settings**,
   **Developer settings**, **OAuth Apps**), so it is not tied to one volunteer.
2. Fill in:
   - Application name: `SVSC website editor`
   - Homepage URL: `https://suddenvalleysafecycling.org`
   - Authorization callback URL: `https://suddenvalleysafecycling.org/oauth/callback`
3. Click **Register application**, then **Generate a new client secret**. Keep the page open.

### 2. Give the two values to Cloudflare

In the Cloudflare dashboard, open **Workers & Pages**, the `svsc-website` Worker, **Settings**,
**Variables and Secrets**. Add two entries, both of type **Secret**:

- `GITHUB_CLIENT_ID`: the app's Client ID.
- `GITHUB_CLIENT_SECRET`: the client secret you just generated.

Use **Secret** for both, even the ID: plain variables set in the dashboard are removed the next
time the site is deployed from `wrangler.jsonc`, but secrets are kept.

### 3. Check it

Open `https://suddenvalleysafecycling.org/admin/`, sign in, and save a test update with
**Keep hidden on the site for now** switched on. A pull request should appear. Close it without
merging, and delete its branch.

### 4. Recommended

Require one approval on `main` (Settings, Branches) once a second person can review. Otherwise a
volunteer with write access can publish their own change as soon as the checks pass.

## Trying the editor on your computer

You can use the editor against your own copy of the files, with no sign-in:

```bash
npx decap-server        # in one terminal, from the repository folder
npm run dev             # in another
```

Then open <http://localhost:3000/admin/index.html>. Saving writes into your copy of the files
instead of opening a pull request. If `decap-server` is not running, the editor asks you to sign
in with GitHub as usual.

## Upgrading the editor

`public/admin/index.html` loads Decap from unpkg at a fixed version, with an `integrity` value so
browsers refuse a file that was changed. To upgrade, check the
[release notes](https://github.com/decaporg/decap-cms/releases), change the version in the
address, and replace the integrity value with the output of:

```bash
curl -sL https://unpkg.com/decap-cms@NEW_VERSION/dist/decap-cms.js | openssl dgst -sha384 -binary | openssl base64 -A
```

(put `sha384-` in front). Then save a test entry as in step 3.
