# Hosting on Cloudflare Pages

The site is a folder of plain files (`out/`). Cloudflare Pages builds that folder from this
repository and serves it. These steps are done once, by someone with access to SVSC's Cloudflare
account and GitHub organization.

## Who should own the accounts

SVSC as a group, not one volunteer. Use a shared SVSC email address for the Cloudflare account and
give at least two people administrator access to Cloudflare, GitHub and the domain.

## Connect the repository

1. In Cloudflare, go to **Workers & Pages**, then **Create**, then **Pages**, then
   **Connect to Git**.
2. Choose this repository.
3. Use these build settings:

   | Setting | Value |
   | --- | --- |
   | Framework preset | Next.js (Static HTML Export) |
   | Build command | `npx next build` |
   | Build output directory | `out` |
   | Production branch | `main` |

4. Save and deploy.

If the build fails because of the Node.js version, add an environment variable named
`NODE_VERSION` with the value `22`.

Cloudflare then builds the site every time `main` changes, and builds a **preview** with its own
address for every pull request opened from a branch of this repository. (Pull requests from forks
do not get a preview.)

## The address of the site

The site needs to know its own public address to write correct links for search engines.

- Normally it reads `url` from `content/site.yaml`.
- For a different address in one environment, set an environment variable named `SITE_URL`.

## The domain

The site's address is **suddenvalleysafecycling.org**. It is registered at Cloudflare, so its DNS
is already in the same account as the Pages project.

1. In the Pages project, open **Custom domains** and add `suddenvalleysafecycling.org`. Cloudflare
   creates the DNS record for you.
2. Optional: add `www.suddenvalleysafecycling.org` as well, then add a redirect rule that sends
   the `www` address to the address without it, so the site has one address.

Until the site is launched, the pages ask search engines not to list them, so it is safe to connect
the domain early.

## The nightly rebuild

The calendar decides what is "coming up" at build time, so the site should rebuild once a day.

1. In the Pages project, open **Settings**, then **Builds & deployments**, then **Deploy hooks**.
   Create a hook for the `main` branch.
2. In this repository on GitHub, open **Settings**, then **Secrets and variables**, then
   **Actions**. Add a secret named `CLOUDFLARE_DEPLOY_HOOK` whose value is the hook's address.

The workflow in `.github/workflows/nightly-rebuild.yml` does the rest.

## Files Cloudflare reads

- `public/_headers` sets security and caching headers.
- `out/404.html` is shown for any address that does not exist. Next.js writes it during the build.

## What is not set up yet

- **Forms.** The email sign-up and the contact form are not built. When they are, they will be
  Cloudflare Pages Functions in a `functions/` folder at the top of this repository, with their
  keys stored in the Pages project's settings and never in this repository.
- **Email.** Bulk email sent "from" a gmail.com address is rejected or marked as spam by the large
  email providers. Updates should be sent from an address at suddenvalleysafecycling.org. In
  Cloudflare, **Email Routing** can forward an address such as `hello@suddenvalleysafecycling.org`
  to the existing Gmail inbox at no cost. The site keeps showing the Gmail address until that
  forwarding is set up and tested.
- **Analytics.** If SVSC wants page counts, use a tool that sets no cookies, so the site needs no
  consent banner.

## Moving to another host

Nothing here depends on Cloudflare except `public/_headers` and the nightly deploy hook. Any host
that can serve a folder of files can serve `out/`.
