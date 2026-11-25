"use client";

import { useId, useState } from "react";

type Recipient = { email: string; name: string; why: string };
type Draft = { subject: string; body: string; lang: string };

export type ComposerStrings = {
  step1: string;
  step2: string;
  step3: string;
  editHint: string;
  signReminder: string;
  open: string;
  copyTo: string;
  copySubject: string;
  copyBody: string;
  copied: string;
  copyFail: string;
  fallback: string;
  selectOne: string;
  privacy: string;
  langNote: string;
};

/** A line that is nothing but [words in square brackets] still needs filling in. */
const unfilled = /^\[[^\]]+\]\s*$/m;

/** Enough rows to show the whole message in browsers that cannot auto-size. */
function rowsFor(text: string): number {
  const lines = text
    .split("\n")
    .reduce((total, line) => total + Math.max(1, Math.ceil(line.length / 46)), 0);
  return Math.min(60, lines + 2);
}

/**
 * Helps a visitor write an email and send it from their own email app.
 * Nothing is sent by this site and nothing typed here leaves the browser.
 *
 * Without JavaScript the page still works: the "open in my email app" link
 * carries the default message.
 */
export function EmailComposer({
  recipients,
  draft,
  alternate,
  strings,
}: {
  recipients: Recipient[];
  /** The message in the page's own language. */
  draft: Draft;
  /** The same message in the other language, with the label of the switch. */
  alternate?: Draft & { useLabel: string; backLabel: string };
  strings: ComposerStrings;
}) {
  const id = useId();
  const [chosen, setChosen] = useState<string[]>(recipients.map((r) => r.email));
  const [usingAlternate, setUsingAlternate] = useState(false);
  const [subject, setSubject] = useState(draft.subject);
  const [body, setBody] = useState(draft.body);
  const [status, setStatus] = useState("");

  const lang = usingAlternate && alternate ? alternate.lang : draft.lang;
  const to = recipients.filter((r) => chosen.includes(r.email)).map((r) => r.email);
  const needsSigning = unfilled.test(body);

  const mailto =
    `mailto:${to.join(",")}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`;

  function toggle(email: string) {
    setChosen((current) =>
      current.includes(email) ? current.filter((e) => e !== email) : [...current, email],
    );
  }

  function switchLanguage() {
    if (!alternate) return;
    const next = usingAlternate ? draft : alternate;
    setUsingAlternate(!usingAlternate);
    setSubject(next.subject);
    setBody(next.body);
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(strings.copied);
    } catch {
      setStatus(strings.copyFail);
    }
  }

  const stepTitle = "font-display text-[1.35rem] leading-tight font-extrabold";
  const stepNumber =
    "font-display mr-3 inline-grid h-9 w-9 place-items-center rounded-full bg-forest-700 pt-0.5 text-[1.05rem] font-extrabold text-cream-50";

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10">
      <fieldset>
        <legend className={stepTitle}>
          <span className={stepNumber} aria-hidden="true">
            1
          </span>
          {strings.step1}
        </legend>
        <ul className="mt-4 grid gap-0">
          {recipients.map((recipient) => {
            const inputId = `${id}-${recipient.email}`;
            return (
              <li
                key={recipient.email}
                className="border-t-[3px] border-dashed border-cream-300 py-3 last:border-b-[3px]"
              >
                <label htmlFor={inputId} className="flex cursor-pointer items-start gap-3">
                  <input
                    id={inputId}
                    type="checkbox"
                    className="check"
                    checked={chosen.includes(recipient.email)}
                    onChange={() => toggle(recipient.email)}
                  />
                  <span>
                    <span className="font-display block text-[1.1rem] leading-snug font-bold">
                      {recipient.name}
                    </span>
                    <span className="block leading-snug text-ink-700">{recipient.why}</span>
                    <span className="block text-[0.98rem] break-all text-ink-700">
                      {recipient.email}
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
        {to.length === 0 ? (
          <p className="mt-3 font-semibold" role="alert">
            {strings.selectOne}
          </p>
        ) : null}
      </fieldset>

      {/* The letter itself, pinned to the board like any other notice. */}
      <div className="board !p-3 sm:!p-6">
        <div className="notice grid gap-8 !px-4 sm:!px-7 sm:!pb-7">
          <div>
            <label htmlFor={`${id}-subject`} className={`${stepTitle} block`}>
              <span className={stepNumber} aria-hidden="true">
                2
              </span>
              {strings.step2}
            </label>
            <input
              id={`${id}-subject`}
              type="text"
              className="field mt-4"
              value={subject}
              lang={lang}
              onChange={(event) => setSubject(event.target.value)}
            />
          </div>

          <div>
            <label htmlFor={`${id}-body`} className={`${stepTitle} block`}>
              <span className={stepNumber} aria-hidden="true">
                3
              </span>
              {strings.step3}
            </label>
            <p id={`${id}-hint`} className="mt-3 text-ink-700">
              {strings.editHint}
            </p>
            {alternate ? (
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="text-ink-700">{strings.langNote}</span>
                <button type="button" className="btn btn--line-dark" onClick={switchLanguage}>
                  {usingAlternate ? alternate.backLabel : alternate.useLabel}
                </button>
              </p>
            ) : null}
            <textarea
              id={`${id}-body`}
              className="field field--auto mt-4"
              rows={rowsFor(body)}
              value={body}
              lang={lang}
              aria-describedby={`${id}-hint ${id}-sign`}
              onChange={(event) => setBody(event.target.value)}
            />
            <p id={`${id}-sign`} className="mt-3 font-semibold">
              {needsSigning ? strings.signReminder : ""}
            </p>
          </div>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap gap-3">
          <a
            href={to.length ? mailto : undefined}
            className="btn btn--green"
            aria-disabled={to.length ? undefined : true}
            role={to.length ? undefined : "link"}
          >
            {strings.open}
          </a>
          <button type="button" className="btn btn--line-dark" onClick={() => copy(to.join(", "))}>
            {strings.copyTo}
          </button>
          <button type="button" className="btn btn--line-dark" onClick={() => copy(subject)}>
            {strings.copySubject}
          </button>
          <button type="button" className="btn btn--line-dark" onClick={() => copy(body)}>
            {strings.copyBody}
          </button>
        </div>
        <p role="status" className="mt-3 min-h-[1.6em] font-semibold text-forest-800">
          {status}
        </p>
        <p className="max-w-[44rem] text-ink-700">{strings.fallback}</p>
        <p className="mt-2 max-w-[44rem] text-ink-700">{strings.privacy}</p>
      </div>
    </div>
  );
}
