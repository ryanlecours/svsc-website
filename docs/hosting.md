# Hosting on Cloudflare Workers

The site is a folder of plain files (`out/`). Cloudflare builds that folder from this repository
and serves it as a Worker with static assets. There is no server code. These steps are done once,
by someone with access to SVSC's Cloudflare account and the GitHub repository.

Cloudflare recommends Workers, not the older Cloudflare Pages, for new sites. The settings live in
[`wrangler.jsonc`](../wrangler.jsonc) at the top of this repository.

## Who should own the accounts

SVSC as a group, not one volunteer. Use a shared SVSC email address for the Cloudflare account and
give at least two people administrator access to Cloudflare, GitHub and the domain.

## Connect the repository

1. In the Cloudflare dashboard, go to **Workers & Pages** and select **Create application**.
2. Select **GitHub** and, if asked, authorize Cloudflare to read the repository.
3. Choose this repository.
4. Use these settings:

   | Setting | Value |
   | --- | --- |
   | Project name | `svsc-website` |
   | Build command | `npx next build` |
   | Deploy command | `npx wrangler deploy` |
   | Preview command | `npx wrangler preview` |
   | Production branch | `main` |

5. Select **Save and Deploy**.

**The project name must be `svsc-website`.** It has to match the `name` in `wrangler.jsonc`, or the
build fails.

If the build fails because of the Node.js version, add a build variable named `NODE_VERSION` with
the value `22`.

Cloudflare then builds and publishes the site every time `main` changes. The first deployment is
reachable at the site's domain (see [The domain](#the-domain)) and at a temporary address ending
in `workers.dev`.

## Preview links on pull requests

Each pull request can get its own preview address, posted as a comment on the pull request.

1. Open the Worker, then **Settings**, then **Builds**.
2. Turn on builds for preview branches.

`wrangler.jsonc` already allows preview addresses (`preview_urls` and `previews`). Preview
addresses on `workers.dev` ask search engines not to list them.

## The address of the site

The site needs to know its own public address to write correct links for search engines.

- Normally it reads `url` from `content/site.yaml`.
- For a different address in one environment, set a build variable named `SITE_URL`.

## The domain

The site's address is **suddenvalleysafecycling.org**. It is registered at Cloudflare, so its DNS
is already in the same account as the Worker.

The domain is written in `wrangler.jsonc` (the `routes` setting), so there is nothing to click.
The first time Cloudflare publishes the site, it attaches the domain, creates the DNS record and
issues the certificate. The certificate can take a few minutes.

To check it, open the Worker, then **Settings**, then **Domains & Routes**. The domain should be
listed there.

If a build fails with a message about the domain or its zone, the domain is not in the Cloudflare
account that owns the Worker. Move the domain into that account, or remove the `routes` setting
and attach the domain by hand under **Domains & Routes**.

Optional: to make `www.suddenvalleysafecycling.org` work too, add a DNS record for `www` (type
`AAAA`, value `100::`, proxied) and a redirect rule that sends the `www` address to the address
without it. The site then still has one address.

Until the site is launched, the pages ask search engines not to list them, so it is safe to connect
the domain early.

At launch, set `workers_dev` to `false` in `wrangler.jsonc`. That switches off the temporary
`workers.dev` address, so the site has one public address.

## The nightly rebuild

The calendar decides what is "coming up" at build time, so the site should rebuild once a day.

1. Open the Worker, then **Settings**, then **Builds**, then **Deploy Hooks**. Create a hook for
   the `main` branch and copy its address.
2. In this repository on GitHub, open **Settings**, then **Secrets and variables**, then
   **Actions**. Add a secret named `CLOUDFLARE_DEPLOY_HOOK` whose value is the hook's address.

The workflow in `.github/workflows/nightly-rebuild.yml` does the rest. Treat the hook's address
like a password: anyone who has it can start a build.

## Email at the domain

In the Cloudflare dashboard, go to **Compute**, then **Email Service**, then **Email Routing**.

1. Add the SVSC Gmail address as a destination address, and click the link in the verification
   email Cloudflare sends to it.
2. Create a routing rule that sends an address such as `hello@suddenvalleysafecycling.org` to that
   destination.
3. Test it by sending a message from a different email account.

Two things to know:

- Forwarding only receives. A reply still goes out from the Gmail address, not from the domain.
- The site keeps showing the Gmail address until forwarding is set up and tested.

## Trying the site the way Cloudflare serves it

```bash
npm run build
npm run preview
```

This serves `out/` at <http://localhost:4321> with Cloudflare's own local tool, using the same
settings as the live site: the same 404 page, the same redirects, the same headers. The automated
tests use it too.

## Files Cloudflare reads

- `wrangler.jsonc`: where the built files are, what to show for a missing page, the site's domain,
  and whether preview addresses are allowed.
- `public/_headers`: security and caching headers.
- `out/404.html`: shown for any address that does not exist. Next.js writes it during the build.

## What is not set up yet

- **Forms.** The email sign-up and the contact form are not built. When they are, they will be a
  small Worker script next to the static files, set as `main` in `wrangler.jsonc`. Keys are stored
  as secrets in the Worker's settings and never in this repository. Once the SVSC inbox is a
  verified destination address, a Worker can send it messages at no cost, so the contact form will
  not need an outside email service.
- **Updates by email.** Bulk email sent "from" a gmail.com address is rejected or marked as spam
  by the large email providers. Updates should be sent from an address at
  suddenvalleysafecycling.org, through an email service SVSC chooses.
- **Analytics.** If SVSC wants page counts, use a tool that sets no cookies, so the site needs no
  consent banner.

## Moving to another host

Only three things here are specific to Cloudflare: `wrangler.jsonc`, `public/_headers`, and the
nightly deploy hook. Any host that can serve a folder of files can serve `out/`.
