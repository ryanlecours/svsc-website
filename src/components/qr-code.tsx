import QRCode from "qrcode";

/**
 * A QR code that opens a web address, drawn at build time.
 * Nothing is loaded from another site and nothing tracks who scans it.
 */
export function QrCode({
  value,
  label,
  className = "",
}: {
  /** The full web address to open. */
  value: string;
  /** What the code is for, read aloud by screen readers. */
  label: string;
  className?: string;
}) {
  const { modules } = QRCode.create(value, { errorCorrectionLevel: "M" });
  const size = modules.size;
  const quiet = 4; // the blank margin a scanner needs around the code

  let squares = "";
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (modules.data[y * size + x]) squares += `M${x} ${y}h1v1h-1z`;
    }
  }

  return (
    <svg
      viewBox={`${-quiet} ${-quiet} ${size + quiet * 2} ${size + quiet * 2}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
      className={className}
    >
      <rect x={-quiet} y={-quiet} width={size + quiet * 2} height={size + quiet * 2} fill="#fff" />
      <path d={squares} fill="#000" />
    </svg>
  );
}
