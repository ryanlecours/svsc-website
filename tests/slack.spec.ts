/**
 * The /workparty command in Slack (worker/slack.ts).
 *
 * Most of these call the Worker code directly, with Slack and GitHub replaced
 * by stand-ins, so no real message is sent and nothing is written to GitHub.
 */
import { expect, test } from "@playwright/test";
import { parse } from "yaml";
import { EventSchema } from "../src/lib/content/schemas";
import { fileName, fileText, fromSlack, handleSlack, hmac, readForm, type WorkParty } from "../worker/slack";

const SECRET = "test-signing-secret";
const env = {
  SLACK_SIGNING_SECRET: SECRET,
  SLACK_BOT_TOKEN: "xoxb-test",
  SLACK_CHANNEL_ID: "C123",
  SLACK_APPROVERS: "UORGANIZER, UOTHER",
  GITHUB_EVENTS_TOKEN: "github-test",
};

const party: WorkParty = {
  title: "Trail work party at Bottoms Up",
  date: "2099-03-14",
  startTime: "09:00",
  endTime: "12:30",
  place: "Gate 13 parking lot",
  purpose: "We clear brush and fix drainage on Bottoms Up.",
  howToTakePart: "Bring gloves and water. Tools are provided.",
  by: "UPLANNER",
};

function form(p: Partial<WorkParty>) {
  return {
    title: { value: { value: p.title } },
    date: { value: { selected_date: p.date } },
    start: { value: { selected_time: p.startTime } },
    end: { value: { selected_time: p.endTime } },
    place: { value: { value: p.place } },
    purpose: { value: { value: p.purpose } },
    how: { value: { value: p.howToTakePart } },
  };
}

async function signed(path: string, body: string, secret = SECRET) {
  const ts = String(Math.floor(Date.now() / 1000));
  return new Request(`https://example.org${path}`, {
    method: "POST",
    headers: {
      "X-Slack-Request-Timestamp": ts,
      "X-Slack-Signature": `v0=${await hmac(secret, `v0:${ts}:${body}`)}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });
}

/** Records every outgoing call and answers like Slack or GitHub would. */
function fakeNetwork(github: (method: string, url: string) => { status: number; body?: object }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Slack and GitHub bodies vary
  const calls: { url: string; method: string; body: any }[] = [];
  const pending: Promise<unknown>[] = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (input: string, init?: RequestInit) => {
    const url = String(input);
    const method = init?.method ?? "GET";
    const body = init?.body ? JSON.parse(String(init.body)) : undefined;
    calls.push({ url, method, body });
    if (url.startsWith("https://api.github.com/")) {
      const answer = github(method, url);
      return new Response(JSON.stringify(answer.body ?? {}), { status: answer.status });
    }
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }) as typeof fetch;
  return {
    calls,
    ctx: { waitUntil: (p: Promise<unknown>) => void pending.push(p) },
    done: async () => {
      await Promise.all(pending);
      globalThis.fetch = original;
    },
  };
}

function click(action: "approve" | "cancel", user: string, p = party) {
  const payload = {
    type: "block_actions",
    user: { id: user },
    response_url: "https://hooks.slack.com/actions/test",
    actions: [{ action_id: action, value: JSON.stringify(p) }],
  };
  return `payload=${encodeURIComponent(JSON.stringify(payload))}`;
}

test.describe("Slack work parties", () => {
  test("only requests signed by Slack are accepted", async () => {
    const body = "command=%2Fworkparty&trigger_id=1";
    const good = await signed("/slack/command", body);
    expect(await fromSlack(good.headers, body, SECRET)).toBe(true);
    expect(await fromSlack(good.headers, body + "x", SECRET)).toBe(false);
    expect(await fromSlack(good.headers, body, "other-secret")).toBe(false);
    // A request more than five minutes old is refused.
    expect(await fromSlack(good.headers, body, SECRET, Date.now() + 10 * 60 * 1000)).toBe(false);

    const net = fakeNetwork(() => ({ status: 500 }));
    const refused = await handleSlack(await signed("/slack/command", body, "wrong"), env, net.ctx);
    await net.done();
    expect(refused.status).toBe(401);
    expect(net.calls).toHaveLength(0);
  });

  test("the form checks its answers", () => {
    expect(readForm(form(party), "UPLANNER", "2026-12-09").party).toEqual(party);
    const bad = readForm(form({ ...party, date: "2020-01-01", endTime: "08:00", place: "" }), "U", "2026-12-09");
    expect(Object.keys(bad.errors ?? {}).sort()).toEqual(["date", "end", "place"]);
  });

  test("the calendar file matches what the site expects", () => {
    expect(fileName(party)).toBe("content/events/2099-03-14-trail-work-party-at-bottoms-up.yaml");
    expect(fileName({ ...party, title: "¡Día de trabajo!" })).toBe("content/events/2099-03-14-dia-de-trabajo.yaml");
    const event = EventSchema.parse(parse(fileText(party)));
    expect(event.kind).toBe("work-party");
    expect(event.title.en).toBe(party.title);
    expect(event.endTime).toBe("12:30");
    // Nobody's Slack ID goes into the public repository.
    expect(fileText(party)).not.toContain("UPLANNER");
  });

  test("a sent form is posted in the channel with Approve and Cancel", async () => {
    const net = fakeNetwork(() => ({ status: 500 }));
    const payload = { type: "view_submission", user: { id: "UPLANNER" }, view: { callback_id: "workparty", state: { values: form(party) } } };
    const response = await handleSlack(await signed("/slack/interactions", `payload=${encodeURIComponent(JSON.stringify(payload))}`), env, net.ctx);
    await net.done();
    expect(response.status).toBe(200);
    const post = net.calls.find((c) => c.url.endsWith("chat.postMessage"));
    expect(post?.body.channel).toBe("C123");
    const actions = post?.body.blocks.find((b: { type: string }) => b.type === "actions");
    expect(actions.elements.map((e: { action_id: string }) => e.action_id)).toEqual(["approve", "cancel"]);
    expect(JSON.parse(actions.elements[0].value)).toEqual(party);
  });

  test("someone who is not an organizer cannot approve", async () => {
    const net = fakeNetwork(() => ({ status: 201 }));
    await handleSlack(await signed("/slack/interactions", click("approve", "USOMEONE")), env, net.ctx);
    await net.done();
    expect(net.calls.some((c) => c.url.includes("github"))).toBe(false);
    expect(net.calls[0].body.response_type).toBe("ephemeral");
  });

  test("an organizer's approval adds the file to main", async () => {
    const net = fakeNetwork(() => ({ status: 201 }));
    await handleSlack(await signed("/slack/interactions", click("approve", "UORGANIZER")), env, net.ctx);
    await net.done();
    const put = net.calls.find((c) => c.method === "PUT");
    expect(put?.url).toBe("https://api.github.com/repos/ryanlecours/svsc-website/contents/content/events/2099-03-14-trail-work-party-at-bottoms-up.yaml");
    expect(put?.body.branch).toBe("main");
    const last = net.calls.at(-1)!;
    expect(last.url).toBe("https://hooks.slack.com/actions/test");
    expect(JSON.stringify(last.body)).toContain("added to the website");
  });

  test("if main only takes pull requests, approval opens one", async () => {
    const net = fakeNetwork((method, url) => {
      if (method === "PUT" && url.includes("contents") && !net.calls.some((c) => c.url.endsWith("git/refs"))) return { status: 409 };
      if (method === "GET") return { status: 200, body: { object: { sha: "abc" } } };
      if (url.endsWith("pulls")) return { status: 201, body: { html_url: "https://github.com/ryanlecours/svsc-website/pull/99" } };
      return { status: 201 };
    });
    await handleSlack(await signed("/slack/interactions", click("approve", "UOTHER")), env, net.ctx);
    await net.done();
    expect(JSON.stringify(net.calls.at(-1)!.body)).toContain("pull/99");
  });

  test("a party already on the calendar is not added twice", async () => {
    const net = fakeNetwork(() => ({ status: 422, body: { message: 'Invalid request.\n\n"sha" wasn\'t supplied.' } }));
    await handleSlack(await signed("/slack/interactions", click("approve", "UORGANIZER")), env, net.ctx);
    await net.done();
    expect(JSON.stringify(net.calls.at(-1)!.body)).toContain("already on the website");
  });

  test("the planner can cancel, and nothing is published", async () => {
    const net = fakeNetwork(() => ({ status: 201 }));
    await handleSlack(await signed("/slack/interactions", click("cancel", "UPLANNER")), env, net.ctx);
    await net.done();
    expect(net.calls).toHaveLength(1);
    expect(net.calls[0].body.text).toContain("was cancelled");
  });
});

test("the live Worker refuses Slack requests it cannot check", async ({ request }) => {
  // No Slack secrets are set when testing, so the Worker refuses everything.
  const response = await request.post("/slack/command", { form: { command: "/workparty" } });
  expect(response.status()).not.toBe(200);
});
