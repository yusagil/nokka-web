import type { ReactNode } from "react";

interface ExampleFigureProps {
  /** What the drawing shows, in the page's language. Screen readers get this; the drawn app text is hidden. */
  alt: string;
  /** "예시" / "Example": always shown, so the drawing is never taken for a screenshot. */
  badge: string;
  caption: ReactNode;
  className?: string;
  /** The drawn screen. Its words are the app's Korean interface on every locale, so they are marked lang="ko". */
  children: ReactNode;
}

/**
 * An app screen drawn in HTML from the app's own labels, in place of a render: one image for assistive technology
 * (role="img" with `alt`), with an "Example" badge before its caption.
 */
export default function ExampleFigure({ alt, badge, caption, className = "", children }: ExampleFigureProps) {
  return (
    <figure className={className}>
      <div
        role="img"
        aria-label={alt}
        className="overflow-hidden rounded-nk-window border border-nk-line bg-nk-paper text-left shadow-nk"
      >
        <div lang="ko" aria-hidden="true" className="select-none">
          {children}
        </div>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-nk-muted">
        <span className="mr-2 inline-flex items-center rounded-nk-field border border-nk-edge px-1.5 align-[1px] text-xs font-semibold text-nk-secondary">
          {badge}
        </span>
        {caption}
      </figcaption>
    </figure>
  );
}
