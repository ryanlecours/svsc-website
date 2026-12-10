# Work parties from Slack

Anyone in the SVSC Slack can plan a work party with `/workparty`. Once an organizer approves it,
it goes on the website calendar by itself, with no GitHub step.

## How it works

1. Someone types `/workparty` in any channel. A form opens with the name, date, start and end
   time, where to meet, what the group will do, and what to bring.
2. **Send for approval** posts the work party in the approval channel, with **Approve and
   publish** and **Cancel** buttons.
3. When an organizer clicks **Approve and publish**, the website adds
   `content/events/<date>-<name>.yaml` to the `main` branch. Cloudflare rebuilds the site, and the
   work party is on the calendar a few minutes later. The message in Slack says so.
4. **Cancel** removes the buttons. The person who planned it or any organizer can cancel.

Only the organizers listed in `SLACK_APPROVERS` (below) can approve. Anyone else who clicks
**Approve** gets a private note saying so, and nothing happens.

The work party goes up in English. A translator can add Spanish later by adding an `es:` line
under each `en:` in the file, the same as any other event. The file does not name anyone.

**If `main` only takes pull requests.** If GitHub's rules for `main` require a pull request or an
approval (see step 4 in [editor-setup.md](editor-setup.md)), the website cannot add the file
directly. It opens a pull request instead and links it in Slack. The work party shows on the
calendar once someone merges it. To keep approvals in Slack instant, either leave that rule off,
or use a token from a repository administrator and leave **Do not allow bypassing the above
settings** off, so the token can skip the rule.

## Cancelling an event

An organizer can cancel an event from Slack in two ways:

- **Cancel this event** under a work party that was approved in Slack. Slack asks to confirm first.
- **`/workparty cancel`** opens a list of every upcoming event on the website, including meetings
  that were added by hand. Pick one, add a note for the channel if you like, and click
  **Cancel event**. The channel is told who cancelled it.

A cancelled event is not deleted. The website adds `cancelled: true` to its file, and the calendar
keeps showing it with a **Cancelled** tag and its name crossed out, so anyone who saw it earlier
knows not to come. Phones and computers that subscribed to the calendar mark it as cancelled too.
It drops off the list of upcoming events after its date, like any other event.

To undo a cancellation, remove the `cancelled: true` line from the file (or untick **Cancelled**
in the editor at `/admin/`). To change other details, edit the file by hand or in the editor.
Only the organizers in `SLACK_APPROVERS` can cancel. `/workparty help` lists the commands.

The code is `worker/slack.ts`. It runs on the same Cloudflare Worker as the site, only for
addresses under `/slack/`, and refuses any request that Slack did not sign.

## One-time setup

You need to be an administrator of the SVSC Slack workspace (or ask one to install the app in
step 2), and an administrator of this GitHub repository. On the free Slack plan, the workspace can
have up to 10 apps, and this uses one.

### 1. Create the Slack app

1. Go to [api.slack.com/apps](https://api.slack.com/apps), click **Create New App**, then
   **From a manifest**, and pick the SVSC workspace.
2. Paste the contents of [slack-app-manifest.yaml](slack-app-manifest.yaml) and click **Create**.
3. On **Basic Information**, under **App Credentials**, find the **Signing Secret**. Keep the page
   open.

### 2. Install it and pick the channel

1. Click **Install App**, then **Install to Workspace**, then **Allow**.
2. Copy the **Bot User OAuth Token**. It starts with `xoxb-`.
3. In Slack, pick the channel where work parties wait for approval (for example #work-parties).
   Type `/invite @SVSC Calendar` in it, so the app can post there.
4. Find the channel's ID: click the channel name at the top, and the ID (starting with `C`) is at
   the bottom of the window.
5. Find each organizer's member ID: click their name, then **View full profile**, then the **⋮**
   button, then **Copy member ID**. It starts with `U`.

### 3. Create a GitHub token

1. Go to GitHub **Settings**, **Developer settings**, **Personal access tokens**,
   **Fine-grained tokens**, **Generate new token**.
2. Name: `SVSC Slack work parties`. Repository access: **Only select repositories**, and pick
   `svsc-website`.
3. Permissions: **Contents** and **Pull requests**, both **Read and write**. Nothing else.
4. Choose an expiration date and put a reminder in your calendar to renew it. When it expires,
   approvals stop working and Slack says so.

### 4. Give the values to Cloudflare

In the Cloudflare dashboard, open **Workers & Pages**, the `svsc-website` Worker, **Settings**,
**Variables and Secrets**. Add five entries, all of type **Secret** (plain variables are removed
the next time the site is deployed):

| Name                   | Value                                                          |
| ---------------------- | -------------------------------------------------------------- |
| `SLACK_SIGNING_SECRET` | The Signing Secret from step 1.                                |
| `SLACK_BOT_TOKEN`      | The `xoxb-` token from step 2.                                 |
| `SLACK_CHANNEL_ID`     | The channel ID from step 2.                                    |
| `SLACK_APPROVERS`      | The organizers' member IDs, separated by commas: `U01,U02`.    |
| `GITHUB_EVENTS_TOKEN`  | The token from step 3.                                         |

To add or remove an organizer later, edit `SLACK_APPROVERS`.

### 5. Check it

Type `/workparty` in Slack, plan a work party on a date far in the future, approve it, and check
that a file appears in `content/events/` on GitHub. Then delete that file on GitHub.

## Testing

`tests/slack.spec.ts` runs the whole flow with stand-ins for Slack and GitHub, so nothing is sent:

```bash
npm run build
npx playwright test tests/slack.spec.ts --project=desktop
```
