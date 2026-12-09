/**
 * Work parties from Slack: someone types /workparty, fills in a form, and once an
 * organizer clicks Approve the work party is added to the website calendar.
 *
 * Cloudflare sends addresses under /slack/ here (see `run_worker_first` in
 * wrangler.jsonc). docs/slack-setup.md has the one-time setup.
 *
 * How it works:
 *   1. /workparty in Slack calls /slack/command. We open the form (a Slack "modal").
 *   2. When the form is sent, Slack calls /slack/interactions. We check the
 *      answers and post them in the work party channel with Approve and Cancel.
 *   3. When an organizer clicks Approve, Slack calls /slack/interactions again.
 *      We write content/events/<date>-<name>.yaml to the main branch on GitHub,
 *      which makes Cloudflare rebuild the site, and say so in Slack.
 *
 * Every request is checked against the Slack signing secret first, so only Slack
 * can reach any of this.
 *
 * Settings, made once in the Cloudflare dashboard. Add all of them as secrets:
 * plain variables are removed on the next deploy.
 *   SLACK_SIGNING_SECRET  From the Slack app's Basic Information page.
 *   SLACK_BOT_TOKEN       The Bot User OAuth Token (xoxb-...) from the Slack app.
 *   SLACK_CHANNEL_ID      The channel where drafts are posted for approval (C...).
 *   SLACK_APPROVERS       Slack member IDs (U...) who may approve, separated by commas.
 *   GITHUB_EVENTS_TOKEN   A fine-grained GitHub token for this repository only,
 *                         with Contents and Pull requests set to Read and write.
 */
import { stringify } from "yaml";
import { EventSchema } from "../src/lib/content/schemas";

export type SlackEnv = {
  SLACK_SIGNING_SECRET?: string;
  SLACK_BOT_TOKEN?: string;
  SLACK_CHANNEL_ID?: string;
  SLACK_APPROVERS?: string;
  GITHUB_EVENTS_TOKEN?: string;
};

type Context = { waitUntil: (promise: Promise<unknown>) => void };

const REPO = "ryanlecours/svsc-website";
const BRANCH = "main";
const CALENDAR = "https://suddenvalleysafecycling.org/calendar/";
const TIME_ZONE = "America/Los_Angeles";

/** The form's answers, as kept on the Approve button until someone clicks it. */
export type WorkParty = {
  title: string;
  date: string;
  startTime: string;
  endTime?: string;
  place: string;
  purpose: string;
  howToTakePart?: string;
  /** Who filled in the form (a Slack member ID). */
  by: string;
};

export async function handleSlack(request: Request, env: SlackEnv, ctx: Context): Promise<Response> {
  const url = new URL(request.url);
  if (request.method !== "POST") return text("Not found", 404);
  if (!env.SLACK_SIGNING_SECRET || !env.SLACK_BOT_TOKEN || !env.SLACK_CHANNEL_ID) {
    return text("Slack is not set up yet. A maintainer needs to follow docs/slack-setup.md.", 500);
  }

  const body = await request.text();
  if (!(await fromSlack(request.headers, body, env.SLACK_SIGNING_SECRET))) {
    return text("This request did not come from Slack.", 401);
  }
  const form = new URLSearchParams(body);

  if (url.pathname === "/slack/command") {
    const opened = await slack(env, "views.open", { trigger_id: form.get("trigger_id"), view: formView() });
    if (!opened.ok) return text(`Sorry, the form did not open (${opened.error}). Please try again.`, 200);
    return new Response(null, { status: 200 });
  }

  if (url.pathname === "/slack/interactions") {
    const payload = JSON.parse(form.get("payload") ?? "{}");
    if (payload.type === "view_submission" && payload.view?.callback_id === "workparty") {
      return submitted(payload, env, ctx);
    }
    if (payload.type === "block_actions") {
      const action = payload.actions?.[0];
      if (action?.action_id === "approve" || action?.action_id === "cancel") {
        ctx.waitUntil(
          clicked(action.action_id, payload, env).catch(() =>
            fetch(payload.response_url, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ response_type: "ephemeral", replace_original: false, text: "Sorry, something went wrong. Nothing was published. Please try again." }),
            }),
          ),
        );
      }
      return new Response(null, { status: 200 });
    }
    return new Response(null, { status: 200 });
  }

  return text("Not found", 404);
}

// ---------------------------------------------------------------------------
// Checking that a request came from Slack
// ---------------------------------------------------------------------------

/** https://api.slack.com/authentication/verifying-requests-from-slack */
export async function fromSlack(headers: Headers, body: string, secret: string, now = Date.now()) {
  const timestamp = headers.get("X-Slack-Request-Timestamp") ?? "";
  const signature = headers.get("X-Slack-Signature") ?? "";
  // Refuse old requests, so a copied request cannot be sent again later.
  if (!/^\d+$/.test(timestamp) || Math.abs(now / 1000 - Number(timestamp)) > 300) return false;
  const expected = `v0=${await hmac(secret, `v0:${timestamp}:${body}`)}`;
  if (expected.length !== signature.length) return false;
  let difference = 0;
  for (let i = 0; i < expected.length; i++) difference |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  return difference === 0;
}

export async function hmac(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const bytes = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message)));
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// ---------------------------------------------------------------------------
// The form
// ---------------------------------------------------------------------------

/** Lengths are capped so the whole work party fits on the Approve button (2,000 characters). */
function formView() {
  const input = (id: string, label: string, max: number, opts: { multiline?: boolean; optional?: boolean; hint?: string; placeholder?: string } = {}) => ({
    type: "input",
    block_id: id,
    optional: opts.optional ?? false,
    label: { type: "plain_text", text: label },
    ...(opts.hint ? { hint: { type: "plain_text", text: opts.hint } } : {}),
    element: {
      type: "plain_text_input",
      action_id: "value",
      multiline: opts.multiline ?? false,
      max_length: max,
      ...(opts.placeholder ? { placeholder: { type: "plain_text", text: opts.placeholder } } : {}),
    },
  });
  return {
    type: "modal",
    callback_id: "workparty",
    title: { type: "plain_text", text: "Plan a work party" },
    submit: { type: "plain_text", text: "Send for approval" },
    close: { type: "plain_text", text: "Cancel" },
    blocks: [
      input("title", "Name", 80, { placeholder: "Trail work party at Bottoms Up" }),
      { type: "input", block_id: "date", label: { type: "plain_text", text: "Date" }, element: { type: "datepicker", action_id: "value" } },
      { type: "input", block_id: "start", label: { type: "plain_text", text: "Start time" }, element: { type: "timepicker", action_id: "value", initial_time: "09:00" } },
      { type: "input", block_id: "end", optional: true, label: { type: "plain_text", text: "End time" }, element: { type: "timepicker", action_id: "value" } },
      input("place", "Where to meet", 160, { placeholder: "Gate 13 parking lot" }),
      input("purpose", "What we will do", 500, { multiline: true, hint: "One or two sentences for the public calendar." }),
      input("how", "What to bring and how to join", 400, { multiline: true, optional: true, placeholder: "Gloves, water and sturdy shoes. Tools are provided. Just show up." }),
    ],
  };
}

type ViewState = Record<string, { value: { value?: string; selected_date?: string; selected_time?: string } }>;

/** Reads the form. Returns the work party, or a message for each box that needs fixing. */
export function readForm(values: ViewState, by: string, today: string): { party?: WorkParty; errors?: Record<string, string> } {
  const get = (id: string) => {
    const v = values[id]?.value;
    return (v?.value ?? v?.selected_date ?? v?.selected_time ?? "").trim();
  };
  const party: WorkParty = {
    title: get("title"),
    date: get("date"),
    startTime: get("start"),
    endTime: get("end") || undefined,
    place: get("place"),
    purpose: get("purpose"),
    howToTakePart: get("how") || undefined,
    by,
  };
  const errors: Record<string, string> = {};
  if (!party.title) errors.title = "Give the work party a name.";
  if (!party.place) errors.place = "Say where to meet.";
  if (!party.purpose) errors.purpose = "Say what the work party will do.";
  if (party.date && party.date < today) errors.date = "Pick a date that has not passed.";
  if (party.endTime && party.startTime && party.endTime <= party.startTime) {
    errors.end = "The end time has to be after the start time.";
  }
  if (JSON.stringify(party).length > 1900) errors.purpose = "Please make the text a little shorter.";
  if (Object.keys(errors).length === 0 && !EventSchema.safeParse(toEvent(party)).success) {
    errors.title = "Something in this form does not fit the calendar. Please check each box.";
  }
  return Object.keys(errors).length ? { errors } : { party };
}

function submitted(payload: { user: { id: string }; view: { state: { values: ViewState } } }, env: SlackEnv, ctx: Context) {
  const { party, errors } = readForm(payload.view.state.values, payload.user.id, todayHere());
  if (errors) return json({ response_action: "errors", errors });
  ctx.waitUntil(
    slack(env, "chat.postMessage", {
      channel: env.SLACK_CHANNEL_ID,
      text: `New work party for the website calendar: ${party!.title}`,
      blocks: draftBlocks(party!),
    }).then(async (posted) => {
      if (!posted.ok) {
        // Most often the bot has not been added to the channel yet.
        await slack(env, "chat.postMessage", {
          channel: party!.by,
          text: `Your work party could not be posted for approval (${posted.error}). Ask an organizer to check docs/slack-setup.md.`,
        });
      }
    }),
  );
  return new Response(null, { status: 200 });
}

// ---------------------------------------------------------------------------
// Approve and Cancel
// ---------------------------------------------------------------------------

type ClickPayload = {
  user: { id: string };
  response_url: string;
  actions: { value: string }[];
};

async function clicked(action: "approve" | "cancel", payload: ClickPayload, env: SlackEnv) {
  const party = JSON.parse(payload.actions[0].value) as WorkParty;
  const who = payload.user.id;
  const approvers = (env.SLACK_APPROVERS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const reply = (body: object) =>
    fetch(payload.response_url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

  if (action === "cancel") {
    if (who !== party.by && !approvers.includes(who)) {
      return reply({ response_type: "ephemeral", replace_original: false, text: "Only the person who planned this work party or an organizer can cancel it." });
    }
    return reply({ replace_original: true, text: `~${party.title}~ was cancelled by <@${who}>. It was not added to the website.` });
  }

  if (!approvers.includes(who)) {
    return reply({ response_type: "ephemeral", replace_original: false, text: "Only the organizers listed in the website settings can approve work parties." });
  }

  // Show that something is happening, and remove the buttons so nobody clicks twice.
  await reply({ replace_original: true, text: `Adding ${party.title} to the website...`, blocks: summaryBlocks(party, `:hourglass_flowing_sand: <@${who}> approved this. Adding it to the website...`) });

  const result = await publish(party, env);
  const note =
    result.kind === "published"
      ? `:white_check_mark: Approved by <@${who}> and added to the website. It shows on the <${CALENDAR}|calendar> in a few minutes.`
      : result.kind === "pull-request"
        ? `:eyes: Approved by <@${who}>. GitHub's rules for the website needed a review first, so it is waiting as <${result.url}|a pull request>. It shows on the calendar once that is merged.`
        : result.kind === "exists"
          ? `:information_source: Approved by <@${who}>, but a work party with this name and date is already on the website, so nothing was changed.`
          : `:warning: <@${who}> approved this, but it could not be added to the website (${result.message}). Nothing was published. Ask whoever looks after the website to check docs/slack-setup.md.`;
  return reply({ replace_original: true, text: `${party.title}: ${note.replace(/<[^|>]*\|?([^>]*)>/g, "$1")}`, blocks: summaryBlocks(party, note, result.kind === "failed" ? party : undefined) });
}

// ---------------------------------------------------------------------------
// The calendar file
// ---------------------------------------------------------------------------

/** The event as it is written to content/events/. Spanish is added later by a translator. */
export function toEvent(party: WorkParty) {
  return {
    title: { en: party.title },
    kind: "work-party" as const,
    date: party.date,
    startTime: party.startTime,
    ...(party.endTime ? { endTime: party.endTime } : {}),
    place: { en: party.place },
    purpose: { en: party.purpose },
    ...(party.howToTakePart ? { howToTakePart: { en: party.howToTakePart } } : {}),
  };
}

export function fileName(party: WorkParty): string {
  const slug = party.title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50)
    .replace(/-+$/, "");
  return `content/events/${party.date}-${slug || "work-party"}.yaml`;
}

export function fileText(party: WorkParty): string {
  return (
    `# Added from Slack with /workparty and approved there by an organizer.\n` +
    `# Spanish can be added under each "en:" as "es:".\n\n` +
    stringify(toEvent(party), { lineWidth: 0 })
  );
}

type Published =
  | { kind: "published" }
  | { kind: "pull-request"; url: string }
  | { kind: "exists" }
  | { kind: "failed"; message: string };

async function publish(party: WorkParty, env: SlackEnv): Promise<Published> {
  if (!env.GITHUB_EVENTS_TOKEN) return { kind: "failed", message: "the GitHub token is not set" };
  const path = fileName(party);
  const content = base64(fileText(party));
  const message = `Add work party: ${party.title} (${party.date})\n\nAdded from Slack with /workparty and approved there.`;

  const direct = await github(env, "PUT", `contents/${path}`, { message, content, branch: BRANCH });
  if (direct.status === 201) return { kind: "published" };
  if (direct.status === 422 && /sha/i.test(direct.text)) return { kind: "exists" };
  if (direct.status !== 409 && direct.status !== 403 && direct.status !== 422) {
    return { kind: "failed", message: `GitHub said ${direct.status}` };
  }

  // main only takes changes through pull requests, so open one instead.
  const head = await github(env, "GET", `git/ref/heads/${BRANCH}`);
  if (head.status !== 200) return { kind: "failed", message: `GitHub said ${head.status}` };
  const branch = `slack/${path.replace("content/events/", "").replace(".yaml", "")}`;
  const made = await github(env, "POST", "git/refs", { ref: `refs/heads/${branch}`, sha: JSON.parse(head.text).object.sha });
  if (made.status !== 201 && made.status !== 422) return { kind: "failed", message: `GitHub said ${made.status}` };
  const saved = await github(env, "PUT", `contents/${path}`, { message, content, branch });
  if (saved.status !== 201) return saved.status === 422 ? { kind: "exists" } : { kind: "failed", message: `GitHub said ${saved.status}` };
  const pr = await github(env, "POST", "pulls", {
    title: `Add work party: ${party.title} (${party.date})`,
    head: branch,
    base: BRANCH,
    body: "Added from Slack with `/workparty` and approved there by an organizer. Merge to put it on the calendar.",
  });
  if (pr.status !== 201) return { kind: "failed", message: `GitHub said ${pr.status}` };
  return { kind: "pull-request", url: JSON.parse(pr.text).html_url };
}

// ---------------------------------------------------------------------------
// Slack messages
// ---------------------------------------------------------------------------

function when(party: WorkParty): string {
  const [y, m, d] = party.date.split("-").map(Number);
  const day = new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  });
  const clock = (t: string) => {
    const [h, min] = t.split(":").map(Number);
    return `${((h + 11) % 12) + 1}:${String(min).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  };
  return `${day}, ${clock(party.startTime)}${party.endTime ? ` to ${clock(party.endTime)}` : ""}`;
}

/** Slack's own markup characters, so typed text shows as typed. */
function plain(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function summaryBlocks(party: WorkParty, note: string, retry?: WorkParty) {
  const lines = [
    `*${plain(party.title)}*`,
    `:calendar: ${when(party)}`,
    `:round_pushpin: ${plain(party.place)}`,
    plain(party.purpose),
    ...(party.howToTakePart ? [`_${plain(party.howToTakePart)}_`] : []),
  ];
  return [
    { type: "section", text: { type: "mrkdwn", text: lines.join("\n") } },
    { type: "context", elements: [{ type: "mrkdwn", text: `Planned by <@${party.by}>` }] },
    { type: "section", text: { type: "mrkdwn", text: note } },
    ...(retry ? [buttons(retry, "Try again")] : []),
  ];
}

function draftBlocks(party: WorkParty) {
  return [
    ...summaryBlocks(party, "An organizer can approve this to put it on the public website calendar."),
    buttons(party, "Approve and publish"),
  ];
}

function buttons(party: WorkParty, approveLabel: string) {
  const value = JSON.stringify(party);
  return {
    type: "actions",
    elements: [
      { type: "button", action_id: "approve", style: "primary", text: { type: "plain_text", text: approveLabel }, value },
      { type: "button", action_id: "cancel", text: { type: "plain_text", text: "Cancel" }, value },
    ],
  };
}

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

async function slack(env: SlackEnv, method: string, body: object): Promise<{ ok: boolean; error?: string }> {
  const response = await fetch(`https://slack.com/api/${method}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.SLACK_BOT_TOKEN}`, "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  return response.json().catch(() => ({ ok: false, error: `status ${response.status}` }));
}

async function github(env: SlackEnv, method: string, path: string, body?: object) {
  const response = await fetch(`https://api.github.com/repos/${REPO}/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${env.GITHUB_EVENTS_TOKEN}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "svsc-website-slack",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: response.status, text: await response.text() };
}

function base64(text: string): string {
  let binary = "";
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function todayHere(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(new Date());
}

function json(body: object): Response {
  return new Response(JSON.stringify(body), { headers: { "Content-Type": "application/json" } });
}

function text(body: string, status: number): Response {
  return new Response(body, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
