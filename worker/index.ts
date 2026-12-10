/**
 * The small piece of server code the site has: GitHub sign-in for the editor at /admin,
 * and the /workparty command in Slack (worker/slack.ts).
 *
 * Everything else is plain files. Cloudflare serves those directly and only
 * sends addresses under /oauth/ and /slack/ here (see `run_worker_first` in wrangler.jsonc).
 *
 * How sign-in works:
 *   1. The editor opens a small window at /oauth/auth.
 *   2. We send that window to GitHub, which asks the volunteer to allow access.
 *   3. GitHub sends the window back to /oauth/callback with a one-time code.
 *   4. We trade the code for a GitHub token and hand it to the editor window,
 *      then close the small window. The token stays in the volunteer's browser:
 *      it is never stored here.
 *
 * Settings, made once in the Cloudflare dashboard (docs/editor-setup.md). Add
 * both as secrets: plain variables are removed on the next deploy.
 *   GITHUB_CLIENT_ID      The ID of the GitHub OAuth app.
 *   GITHUB_CLIENT_SECRET  Its secret.
 */

import { handleSlack, type SlackEnv } from "./slack";

type Env = SlackEnv & {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
};

const STATE_COOKIE = "svsc_oauth_state";

/** The only access the editor asks for: changing public repositories. */
const SCOPE = "public_repo";

const worker = {
  async fetch(request: Request, env: Env, ctx: { waitUntil: (promise: Promise<unknown>) => void }): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/slack/")) return handleSlack(request, env, ctx);
    if (url.pathname === "/oauth/auth") return start(url, env);
    if (url.pathname === "/oauth/callback") return finish(request, url, env);
    return env.ASSETS.fetch(request);
  },
};

export default worker;

/** Where GitHub sends the volunteer back to. GitHub only accepts the https address. */
function callbackAddress(url: URL): string {
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  return `${local ? url.protocol : "https:"}//${url.host}/oauth/callback`;
}

function start(url: URL, env: Env): Response {
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    return page("Sign-in is not set up yet. A maintainer needs to follow docs/editor-setup.md.", 500);
  }
  const state = crypto.randomUUID();

  const github = new URL("https://github.com/login/oauth/authorize");
  github.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
  github.searchParams.set("redirect_uri", callbackAddress(url));
  github.searchParams.set("scope", SCOPE);
  github.searchParams.set("state", state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: github.toString(),
      // Proves that the volunteer who comes back is the one who left from here.
      "Set-Cookie": `${STATE_COOKIE}=${state}; Path=/oauth/; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
      "Cache-Control": "no-store",
    },
  });
}

async function finish(request: Request, url: URL, env: Env): Promise<Response> {
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = request.headers.get("Cookie") ?? "";
  const expected = cookie.match(new RegExp(`(?:^|;\\s*)${STATE_COOKIE}=([^;]+)`))?.[1];

  if (!code || !state || !expected || state !== expected) {
    return handOver(url.origin, "error", { message: "Sign-in expired or was interrupted. Please try again." });
  }
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    return handOver(url.origin, "error", { message: "Sign-in is not set up yet." });
  }

  const response = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "User-Agent": "svsc-website-editor-sign-in",
    },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: callbackAddress(url),
    }),
  });
  const data = (await response.json().catch(() => ({}))) as {
    access_token?: string;
    error_description?: string;
  };

  if (!data.access_token) {
    return handOver(url.origin, "error", {
      message: data.error_description ?? "GitHub did not allow the sign-in. Please try again.",
    });
  }
  return handOver(url.origin, "success", { token: data.access_token, provider: "github" });
}

/**
 * The page shown in the small sign-in window. It passes the result to the
 * editor window, but only if that window is on this same site.
 */
function handOver(origin: string, status: "success" | "error", content: object): Response {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  const script = `
    (function () {
      var origin = ${safeJson(origin)};
      var message = ${safeJson(message)};
      function receive(event) {
        if (event.origin !== origin) return;
        window.removeEventListener("message", receive);
        window.opener.postMessage(message, origin);
        setTimeout(function () { window.close(); }, 250);
      }
      if (!window.opener) {
        document.getElementById("note").textContent = "Please close this window and sign in again from the editor.";
        return;
      }
      window.addEventListener("message", receive);
      window.opener.postMessage("authorizing:github", origin);
    })();
  `;
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">` +
      `<title>Signing in</title></head><body><p id="note">Signing in. This window closes on its own.</p>` +
      `<script>${script}</script></body></html>`,
    {
      status: status === "success" ? 200 : 400,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "Set-Cookie": `${STATE_COOKIE}=; Path=/oauth/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
      },
    },
  );
}

/** JSON that is safe to put inside a <script> tag. */
function safeJson(value: string): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function page(text: string, status: number): Response {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">` +
      `<title>Editor sign-in</title></head><body><p>${text}</p></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
  );
}
