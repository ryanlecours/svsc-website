"use client";

import { useEffect, useReducer, useState, useSyncExternalStore } from "react";

export type Slide = { src: string; alt: string; caption: string };

type Strings = {
  /** Read aloud as the name of the whole slideshow. */
  label: string;
  previous: string;
  next: string;
  pause: string;
  play: string;
  /** For example "Photo {n} of {total}". */
  count: string;
};

/** How long each photo stays up, in milliseconds. */
const HOLD = 6000;

// Some people ask their device to cut down on movement. For them the photos
// do not change on their own; the arrows still work.
const motionQuery = "(prefers-reduced-motion: reduce)";
function watchMotion(onChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Photos that fade from one to the next, like prints being swapped on the
 * board. It waits while a mouse pointer is on it, it pauses when someone
 * reaches it with the keyboard, and it has a pause button, so nobody is made
 * to read a moving caption.
 *
 * Without JavaScript the first photo simply stays up.
 */
export function Slideshow({
  slides,
  strings,
  className = "",
}: {
  slides: Slide[];
  strings: Strings;
  className?: string;
}) {
  const total = slides.length;
  // Which photo is up, and which have been fetched so far. A photo is only
  // fetched once it is about to be shown. The number sent to `move` is how
  // many photos to step: 1 forward, -1 back.
  const [{ index, fetched }, move] = useReducer(
    (state: { index: number; fetched: Set<number> }, by: number) => {
      const index = (state.index + by + total) % total;
      return { index, fetched: new Set(state.fetched).add(index).add((index + 1) % total) };
    },
    { index: 0, fetched: new Set([0, 1 % total]) },
  );
  const [paused, setPaused] = useState(false);
  // True while a mouse pointer rests on the photos.
  const [hover, setHover] = useState(false);
  const lessMotion = useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );

  const running = total > 1 && !paused && !hover && !lessMotion;

  // Each photo gets its full six seconds, even right after someone presses
  // an arrow: the timer starts again whenever the photo changes.
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => move(1), HOLD);
    return () => window.clearTimeout(timer);
  }, [running, index]);

  if (total === 0) return null;
  const current = slides[index];

  return (
    <div
      role="group"
      aria-label={strings.label}
      className={`photo slideshow ${className}`}
      // Only a mouse can hover. A finger tapping the photos must not leave
      // them stuck.
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHover(true);
      }}
      onPointerLeave={() => setHover(false)}
      // Someone arriving by keyboard gets a still photo. The Pause button
      // then reads "Play", and pressing it starts the photos again.
      onFocus={(event) => {
        const cameFromOutside = !event.currentTarget.contains(event.relatedTarget);
        if (cameFromOutside && event.target.matches(":focus-visible")) setPaused(true);
      }}
    >
      <div className="slideshow-frame">
        {slides.map((slide, i) =>
          fetched.has(i) ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={slide.src}
              src={slide.src}
              srcSet={`${slide.src.replace(/\.jpg$/, "-800.jpg")} 800w, ${slide.src} 1600w`}
              sizes="(min-width: 64rem) 26rem, 100vw"
              alt={slide.alt}
              aria-hidden={i === index ? undefined : true}
              data-current={i === index}
              width={1600}
              height={1067}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          ) : null,
        )}
      </div>

      <p className="slideshow-caption">{current.caption}</p>

      {total > 1 ? (
        <div className="slideshow-controls">
          <button type="button" onClick={() => move(-1)} aria-label={strings.previous}>
            <span aria-hidden="true">&larr;</span>
          </button>
          {lessMotion ? null : (
            <button type="button" onClick={() => setPaused(!paused)} className="slideshow-toggle">
              {paused ? strings.play : strings.pause}
            </button>
          )}
          <button type="button" onClick={() => move(1)} aria-label={strings.next}>
            <span aria-hidden="true">&rarr;</span>
          </button>
          <span className="slideshow-count">
            {strings.count.replace("{n}", String(index + 1)).replace("{total}", String(total))}
          </span>
        </div>
      ) : null}
    </div>
  );
}
