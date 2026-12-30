import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ArrowUpRight(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...line} strokeWidth={2} {...p}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function Plus(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...line} strokeWidth={1.6} {...p}>
      <path d="M12 4v16M4 12h16" />
    </svg>
  );
}

export function Star(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" {...p}>
      <path d="m12 2.5 2.9 6.2 6.6.7-4.9 4.5 1.4 6.6L12 17.2l-6 3.3 1.4-6.6L2.5 9.4l6.6-.7z" />
    </svg>
  );
}

export function Stars({ size = 22 }: { size?: number }) {
  return (
    <div className="stars" aria-label="5 von 5 Sternen">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} width={size} height={size} />
      ))}
    </div>
  );
}

export function Quote(p: P) {
  return (
    <svg viewBox="0 0 32 24" width="26" height="20" fill="currentColor" {...p}>
      <path d="M0 24V14C0 6 4 1.3 12 0l1.3 3.2C8.8 4.6 6.6 7.4 6.4 11H12v13zm18 0V14c0-8 4-12.7 12-14l1.3 3.2c-4.5 1.4-6.7 4.2-6.9 7.8H30v13z" />
    </svg>
  );
}

export function Instagram(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...line} strokeWidth={1.8} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r=".6" fill="currentColor" />
    </svg>
  );
}

export function TikTok(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" {...p}>
      <path d="M16.6 3c.4 2.4 1.9 4 4.4 4.2v3.1c-1.6.1-3-.4-4.4-1.3v6.3c0 4-3.3 6.7-7.1 6-2.6-.5-4.6-2.8-4.6-5.5 0-3.5 3.1-6.2 6.6-5.6v3.3c-1.6-.5-3.3.6-3.3 2.3 0 1.3 1 2.4 2.4 2.4 1.5 0 2.6-1.1 2.6-2.8V3z" />
    </svg>
  );
}

export function XLogo(p: P) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" {...p}>
      <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />
    </svg>
  );
}

/* Line icons for the services */
export function ServiceIcon({ name }: { name: string }) {
  const props = { viewBox: "0 0 56 56", width: 56, height: 56, ...line };
  switch (name) {
    case "kitchen":
      return (
        <svg {...props}>
          <rect x="6" y="14" width="22" height="34" rx="1.5" />
          <path d="M6 24h22M6 36h22M10 19h6M10 30h4M10 42h4" />
          <rect x="31" y="14" width="19" height="34" rx="1.5" />
          <path d="M34 26v6M12 14V9h6v5M15 9V6" />
          <circle cx="22" cy="19" r="1.2" />
        </svg>
      );
    case "loft":
      return (
        <svg {...props}>
          <path d="M6 48h44M10 48V36h8v-8h8v-8h8v-8h8M10 36h8M18 28h8M26 20h8" />
          <path d="M44 6 30 20M36 6h8v8" />
          <path d="M38 48V34m0 0c0-3 3-5 5-5m-5 5c0-3-2-4-4-4" />
          <path d="M33 48l2-10h6l2 10" />
        </svg>
      );
    case "bath":
      return (
        <svg {...props}>
          <path d="M8 30h42v6a10 10 0 0 1-10 10H18A10 10 0 0 1 8 36z" />
          <path d="M14 46l-2 4M44 46l2 4M14 30V10a4 4 0 0 1 8 0v2" />
          <path d="M18 14h8M20 18v2M24 18v2M22 22v2" />
          <path d="M34 26h10v4H34z" />
        </svg>
      );
    case "extension":
      return (
        <svg {...props}>
          <path d="M4 24 28 8l24 16" />
          <path d="M9 21v28h38V21" />
          <rect x="16" y="30" width="24" height="19" />
          <path d="M16 36h24M16 42h24M20 26h16" />
          <circle cx="22" cy="45" r="1.5" />
          <circle cx="34" cy="45" r="1.5" />
        </svg>
      );
    case "restore":
      return (
        <svg {...props}>
          <path d="M10 6h30v36H10z" />
          <path d="M40 42c0 4-3 8-8 8H8c4 0 6-4 6-8" />
          <path d="M16 12l2 2-2 2-2-2zM26 12l2 2-2 2-2-2zM21 20l2 2-2 2-2-2zM16 28l2 2-2 2-2-2zM26 28l2 2-2 2-2-2zM33 20l2 2-2 2-2-2z" />
          <path d="M44 14l6-6M42 20l4 4-10 10-4-4z" />
        </svg>
      );
    case "outdoor":
    default:
      return (
        <svg {...props}>
          <path d="M4 34h48v16H4z" />
          <path d="M4 42h48M16 34v8M32 34v8M48 34v8M10 42v8M24 42v8M40 42v8" />
          <path d="M30 30 44 12l4 3-14 18" />
          <path d="M44 12l4-6 4 3-4 6" />
          <path d="M22 30c2-4 6-6 10-4" />
        </svg>
      );
  }
}
