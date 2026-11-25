import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { getMessages } from "@/i18n/messages";
import { fontClasses } from "@/lib/fonts";

// The page shown for any address that does not exist. It sits outside both
// language layouts, so it greets the visitor in English and in Spanish.

export const metadata: Metadata = {
  title: "Page not found | SVSC",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  const en = getMessages("en").notFound;
  const es = getMessages("es").notFound;

  return (
    <html lang="en" className={fontClasses}>
      <body>
        <div className="beam" aria-hidden="true" />
        <main className="wrap grid flex-1 place-items-center py-16">
          <div className="signboard max-w-[46rem]">
            <p className="nameplate">404</p>
            <h1 className="mt-6 text-[clamp(2.2rem,1.4rem+3.4vw,3.6rem)] leading-[1.04] font-extrabold tracking-[-0.018em]">
              {en.title}
            </h1>
            <p className="mt-4 text-[1.2rem] leading-[1.5]">{en.text}</p>
            <p className="mt-7">
              <Link href="/" className="btn btn--cream">
                {en.home}
              </Link>
            </p>

            <div lang="es" className="mt-10 border-t-2 border-dashed border-cream-50/50 pt-8">
              <h2 className="text-[1.7rem] leading-[1.1] font-extrabold">{es.title}</h2>
              <p className="mt-3 text-[1.2rem] leading-[1.5]">{es.text}</p>
              <p className="mt-6">
                <Link href="/es/" className="btn btn--line">
                  {es.home}
                </Link>
              </p>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
