"use client";

/** Opens the browser's print window. Not shown on the printed page itself. */
export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" className="btn btn--line-dark no-print" onClick={() => window.print()}>
      {label}
    </button>
  );
}
