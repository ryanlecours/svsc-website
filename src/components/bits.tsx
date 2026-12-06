import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { dateParts } from "@/lib/dates";

/** Structured data for search engines. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** A small decal. Hatching means "not settled yet". */
export function Tag({
  children,
  variant = "line",
}: {
  children: ReactNode;
  variant?: "line" | "solid" | "ink" | "hatch";
}) {
  const style = variant === "line" ? "" : ` tag--${variant}`;
  return <span className={`tag${style}`}>{children}</span>;
}

/** A brown arrow plank: a link that points somewhere. */
export function PlankLink({
  href,
  children,
  solo = false,
}: {
  href: string;
  children: ReactNode;
  /** True when the plank is not attached to a signpost. */
  solo?: boolean;
}) {
  const plank = <span className={solo ? "plank plank--solo" : "plank"}>{children}</span>;

  // A link to another site or an email address is a plain link.
  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} className="plank-link">
        {plank}
      </a>
    );
  }
  return (
    <Link href={href} className="plank-link">
      {plank}
    </Link>
  );
}

/** A tear-off calendar leaf. Decorative: the date is always written out beside it. */
export function DateLeaf({ date, locale }: { date: string; locale: Locale }) {
  const parts = dateParts(date, locale);
  return (
    <div className="leaf" aria-hidden="true">
      <span className="leaf__month">{parts.month}</span>
      <span className="leaf__day">{parts.day}</span>
      <span className="leaf__year">{parts.year}</span>
    </div>
  );
}

/**
 * How much of a route is trail, dirt road and pavement. The bar uses three
 * different patterns and the same numbers are written out underneath, so it
 * never depends on color.
 */
export function SurfaceBar({
  surface,
  labels,
}: {
  surface: { trail: number; dirtRoad: number; paved: number };
  labels: { trail: string; dirtRoad: string; paved: string };
}) {
  const parts = [
    { key: "trail", value: surface.trail, label: labels.trail, className: "surface__trail" },
    { key: "dirt", value: surface.dirtRoad, label: labels.dirtRoad, className: "surface__dirt" },
    { key: "paved", value: surface.paved, label: labels.paved, className: "surface__paved" },
  ].filter((part) => part.value > 0);

  return (
    <div>
      <div className="surface" aria-hidden="true">
        {parts.map((part) => (
          <span key={part.key} className={part.className} style={{ flexBasis: `${part.value}%` }} />
        ))}
      </div>
      <p className="mt-1.5 text-[0.98rem] leading-snug text-ink-700">
        {parts.map((part) => `${part.value}% ${part.label}`).join(", ")}
      </p>
    </div>
  );
}

/** A US speed limit sign reading 25. It shows SVSC's request, not today's limit. */
export function SpeedSign({ alt, className = "" }: { alt: string; className?: string }) {
  const lettering = {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fill: "#1f2a24",
  } as const;

  return (
    <svg viewBox="0 0 120 150" role="img" aria-label={alt} className={className}>
      <rect x="1" y="1" width="118" height="148" rx="11" fill="#1f2a24" />
      <rect x="6" y="6" width="108" height="138" rx="7" fill="#fff" />
      <text x="60" y="35" textAnchor="middle" fontSize="19" letterSpacing="0.6" style={lettering}>
        SPEED
      </text>
      <text x="60" y="56" textAnchor="middle" fontSize="19" letterSpacing="0.6" style={lettering}>
        LIMIT
      </text>
      <text x="60" y="126" textAnchor="middle" fontSize="76" letterSpacing="-2" style={lettering}>
        25
      </text>
    </svg>
  );
}

/**
 * Contour lines, like the ones on a trail map. Drawn by arithmetic so the
 * same picture comes out every build. Purely decorative.
 */
export function Contours({ className = "", seed = 1 }: { className?: string; seed?: number }) {
  const rings = 11;
  const steps = 40;
  const round = (value: number) => Math.round(value * 10) / 10;

  const paths = Array.from({ length: rings }, (_, ring) => {
    const base = 26 + ring * 30;
    const points = Array.from({ length: steps }, (_, step) => {
      const angle = (step / steps) * Math.PI * 2;
      const wobble =
        1 +
        0.17 * Math.sin(3 * angle + seed + ring * 0.33) +
        0.09 * Math.sin(5 * angle + seed * 2.1 + ring * 0.61) +
        0.05 * Math.sin(2 * angle + ring);
      return [
        round(330 + Math.cos(angle) * base * wobble * 1.55),
        round(190 + Math.sin(angle) * base * wobble),
      ] as const;
    });
    const mid = (a: readonly [number, number], b: readonly [number, number]) =>
      `${round((a[0] + b[0]) / 2)} ${round((a[1] + b[1]) / 2)}`;
    const start = mid(points[steps - 1], points[0]);
    const curves = points
      .map((point, index) => `Q${point[0]} ${point[1]} ${mid(point, points[(index + 1) % steps])}`)
      .join("");
    return { d: `M${start}${curves}Z`, bold: ring % 4 === 3 };
  });

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 400"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      {paths.map((path) => (
        <path
          key={path.d}
          d={path.d}
          fill="none"
          stroke="currentColor"
          strokeWidth={path.bold ? 2.2 : 1.1}
        />
      ))}
    </svg>
  );
}

/**
 * A photo, shown like a print pinned to the board, with an optional caption.
 *
 * Every photo in `public/images/` is saved at 3:2 in two sizes: `name.jpg`
 * (1600 wide) and `name-800.jpg` (800 wide, for phones). Give this the big
 * one and it finds the small one by its name.
 */
export function Photo({
  src,
  alt,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  const small = src.replace(/\.jpg$/, "-800.jpg");
  return (
    <figure className={`photo ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        srcSet={`${small} 800w, ${src} 1600w`}
        sizes="(min-width: 60rem) 44rem, 100vw"
        alt={alt}
        width={1600}
        height={1067}
        loading="lazy"
        decoding="async"
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
