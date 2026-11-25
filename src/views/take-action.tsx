import type { Metadata } from "next";
import Link from "next/link";
import { EmailComposer } from "@/components/email-composer";
import { PageHeader } from "@/components/page-header";
import { localePath, t, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getTakeAction } from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo";

export function takeActionMetadata(locale: Locale): Metadata {
  const m = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/gate-13/take-action",
    title: m.action.seoTitle,
    description: m.action.description,
  });
}

export function TakeActionView({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const action = getTakeAction();
  const other: Locale = locale === "en" ? "es" : "en";

  const draftIn = (language: Locale) => ({
    subject: t(language, action.subject),
    body: t(language, action.body).trim(),
    lang: language,
  });

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: m.nav.gate13, href: "/gate-13" }]}
        title={m.action.title}
        lead={t(locale, action.intro)}
        updated={action.updated}
        translationPending={locale === "es"}
      />

      <div className="wrap pb-24">
        <div className="max-w-[46rem]">
        <EmailComposer
          recipients={action.recipients.map((recipient) => ({
            email: recipient.email,
            name: recipient.name,
            why: t(locale, recipient.why),
          }))}
          draft={draftIn(locale)}
          alternate={{
            ...draftIn(other),
            useLabel: other === "es" ? m.action.useEs : m.action.useEn,
            backLabel: other === "es" ? m.action.useEn : m.action.useEs,
          }}
          strings={{
            step1: m.action.step1,
            step2: m.action.step2,
            step3: m.action.step3,
            editHint: m.action.editHint,
            signReminder: m.action.signReminder,
            open: m.action.open,
            copyTo: m.action.copyTo,
            copySubject: m.action.copySubject,
            copyBody: m.action.copyBody,
            copied: m.action.copied,
            copyFail: m.action.copyFail,
            fallback: m.action.fallback,
            selectOne: m.action.selectOne,
            privacy: m.action.privacy,
            langNote: m.action.langNote,
          }}
        />

        <p className="mt-12">
          <Link href={localePath(locale, "/gate-13")} className="more">
            {m.action.back}
          </Link>
        </p>
        </div>
      </div>
    </>
  );
}
