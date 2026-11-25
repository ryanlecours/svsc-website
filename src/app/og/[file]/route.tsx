import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { locales } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getSite } from "@/lib/content/load";
import { allRoutes, shareImageFile } from "@/lib/routes";

// Share images: the picture shown when a link to the site is posted to
// Facebook, a group chat, and so on. One per page per language, drawn at
// build time as a green signboard with the page's title on it.
//
//   /og/en-gate-13.png
//   /og/es-plan-a-visit--where-to-park.png

export const dynamic = "force-static";
export const dynamicParams = false;

const green = "#2f5d3a";
const greenDeep = "#14291c";
const cream = "#fcfaf4";
const page = "#f6f1e7";
const yellow = "#f2c230";

function cards() {
  return locales.flatMap((locale) =>
    allRoutes().map((route) => ({
      file: shareImageFile(locale, route.path),
      locale,
      title: route.title(locale),
      isHome: route.path === "/",
    })),
  );
}

export function generateStaticParams() {
  return cards().map(({ file }) => ({ file }));
}

/** The sign lettering font, read from the installed package. */
function overpass(weight: 600 | 800): ArrayBuffer {
  const file = path.join(
    process.cwd(),
    "node_modules/@fontsource/overpass/files",
    `overpass-latin-${weight}-normal.woff`,
  );
  const buffer = fs.readFileSync(file);
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
}

/** Longer titles get smaller lettering so they still fit the sign. */
function titleSize(title: string): number {
  if (title.length <= 22) return 100;
  if (title.length <= 40) return 82;
  if (title.length <= 62) return 68;
  return 58;
}

/** "One. Two." -> ["One.", "Two."] */
function sentences(text: string): [string, string | null] {
  const index = text.indexOf(". ");
  if (index === -1) return [text, null];
  return [text.slice(0, index + 1), text.slice(index + 2)];
}

const bolt = (position: Record<string, number>) => (
  <div
    style={{
      position: "absolute",
      width: 16,
      height: 16,
      borderRadius: 8,
      backgroundColor: greenDeep,
      border: "3px solid rgba(252, 250, 244, 0.45)",
      ...position,
    }}
  />
);

export async function GET(_request: Request, context: RouteContext<"/og/[file]">) {
  const { file } = await context.params;
  const card = cards().find((item) => item.file === file);
  if (!card) return new Response("Not found", { status: 404 });

  const site = getSite();
  const tagline = getMessages(card.locale).share.tagline;
  const [first, second] = card.isHome ? sentences(card.title) : [card.title, null];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: page,
          padding: "38px 44px 50px",
        }}
      >
        {/* The signboard. */}
        <div
          style={{
            display: "flex",
            flex: 1,
            backgroundColor: green,
            borderRadius: 30,
            padding: 18,
            boxShadow: `0 12px 0 ${greenDeep}`,
          }}
        >
          {/* The routed line that follows its edge. */}
          <div
            style={{
              position: "relative",
              display: "flex",
              flex: 1,
              flexDirection: "column",
              justifyContent: "space-between",
              border: "3px solid rgba(252, 250, 244, 0.5)",
              borderRadius: 16,
              padding: "44px 56px 38px",
              fontFamily: "Overpass",
              color: cream,
            }}
          >
            {bolt({ top: 14, left: 14 })}
            {bolt({ top: 14, right: 14 })}
            {bolt({ bottom: 14, left: 14 })}
            {bolt({ bottom: 14, right: 14 })}

            <div style={{ display: "flex" }}>
              <div
                style={{
                  display: "flex",
                  border: `3px solid ${cream}`,
                  borderRadius: 9,
                  padding: "10px 20px 3px",
                  fontSize: 26,
                  fontWeight: 600,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                }}
              >
                {site.name}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: titleSize(card.title),
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: -1.5,
              }}
            >
              <div style={{ display: "flex", textWrap: "balance" }}>{first}</div>
              {second ? (
                <div style={{ display: "flex", textWrap: "balance", color: yellow }}>{second}</div>
              ) : null}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 27,
                fontWeight: 600,
                color: second ? cream : yellow,
              }}
            >
              {tagline}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Overpass", data: overpass(800), weight: 800, style: "normal" },
        { name: "Overpass", data: overpass(600), weight: 600, style: "normal" },
      ],
    },
  );
}
