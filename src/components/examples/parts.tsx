import type { ReactNode } from "react";

/*
 * Pieces for drawing the app's screens in HTML. They follow the app's design system (NokkaColor, NokkaMetrics):
 * sidebar and paper surfaces, 5/6/12px corners, `accent` for on/detected/selected, `live` only for the recording dot.
 * What they draw is an illustration inside an ExampleFigure, hidden from assistive technology there.
 */

const svg = (children: ReactNode, size = 14) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    {children}
  </svg>
);

export const Icon = {
  mic: svg(
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </>,
  ),
  speaker: svg(
    <>
      <path d="M4 10v4h3l5 4V6L7 10z" />
      <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />
    </>,
  ),
  record: svg(<circle cx="12" cy="12" r="7" />),
  display: svg(
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M9 20h6M12 16v4" />
    </>,
  ),
  search: svg(
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>,
  ),
  pencil: svg(<path d="M5 19h3L19 8l-3-3L5 16zM14 7l3 3" />, 11),
  arrowUp: svg(<path d="M12 19V5M6 11l6-6 6 6" />, 13),
  check: svg(<path d="m5 12.5 4.5 4.5L19 7.5" />, 12),
  wave: svg(<path d="M3 12h2l2-5 3 10 3-8 2 5 2-2h4" />, 13),
  close: svg(<path d="M6 6l12 12M18 6 6 18" />, 12),
  bubble: svg(<path d="M5 5h14v10H10l-5 4z" />),
  play: svg(<path d="M8 5v14l11-7z" />, 11),
  doc: svg(
    <>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4" />
    </>,
  ),
};

/** The window's top bar: three plain dots (no traffic-light colors) and a title. */
export function TitleBar({ title, children }: { title?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex min-h-9 items-center gap-3 border-b border-nk-line bg-nk-sidebar px-3 py-1.5">
      <span className="flex shrink-0 gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2.5 w-2.5 rounded-full bg-nk-line" />
        ))}
      </span>
      {title && <span className="min-w-0 truncate text-[12px] font-medium text-nk-secondary">{title}</span>}
      {children && <span className="ml-auto flex shrink-0 items-center gap-1.5">{children}</span>}
    </div>
  );
}

/** An app button: `primary` is the action pair, otherwise a bordered control. */
export function MockButton({
  children,
  primary = false,
  small = false,
  className = "",
}: {
  children: ReactNode;
  primary?: boolean;
  small?: boolean;
  className?: string;
}) {
  const size = small ? "h-6 px-2 text-[11px]" : "h-8 px-3 text-[13px]";
  const tone = primary
    ? "bg-nk-action text-nk-on-action"
    : "border border-nk-edge bg-nk-control text-nk-ink";
  return (
    <span
      className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-nk-control font-medium ${size} ${tone} ${className}`}
    >
      {children}
    </span>
  );
}

/** A speaker in the live window's bar, with the pencil that opens its naming row. */
export function SpeakerChip({ name, selected = false }: { name: string; selected?: boolean }) {
  return (
    <span
      className={`inline-flex h-6 items-center gap-1 rounded-nk-field px-2 text-[12px] font-medium text-nk-ink ${
        selected ? "bg-nk-selected ring-1 ring-nk-accent" : "bg-nk-selected"
      }`}
    >
      {name}
      <span className="text-nk-secondary">{Icon.pencil}</span>
    </span>
  );
}

/** A switch in its on state. */
export function Switch() {
  return (
    <span className="relative inline-flex h-[18px] w-8 shrink-0 items-center rounded-full bg-nk-accent">
      <span className="absolute right-0.5 h-3.5 w-3.5 rounded-full bg-nk-paper" />
    </span>
  );
}

/** A status label: positive in accent with its symbol, neutral in secondary. The words carry the meaning. */
export function Status({ children, positive = false }: { children: ReactNode; positive?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-[12px] font-medium ${positive ? "text-nk-accent" : "text-nk-secondary"}`}
    >
      {positive ? Icon.wave : null}
      {children}
    </span>
  );
}

/** The recording dot: the one place `live` is used. */
export function LiveDot() {
  return <span className="h-2 w-2 shrink-0 rounded-full bg-nk-live" />;
}
