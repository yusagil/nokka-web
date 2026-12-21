import type { ReactNode } from "react";
import type { Dictionary, Locale } from "@/dictionaries";
import { withAppLabels } from "./appLabels";
import SectionHeading from "./SectionHeading";

interface FeaturesGridProps {
  dict: Dictionary["features"];
  locale: Locale;
}

type FeatureKey = keyof Dictionary["features"]["items"];

const icon = (children: ReactNode) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const ICONS: Record<FeatureKey, ReactNode> = {
  menubar: icon(
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 8h18M15 6h.01M18 6h.01" />
      <path d="M8 13h8M8 16h5" />
    </>,
  ),
  meetingEnd: icon(
    <>
      <path d="M4 5h16v10H10l-5 4V5z" />
      <path d="M9 10h6" />
    </>,
  ),
  tracks: icon(
    <>
      <path d="M3 8h2l2-3 3 6 2-3h2l2-2 2 2h3" />
      <path d="M3 17h3l2-2 2 4 2-4 2 2h7" />
    </>,
  ),
  reconnect: icon(
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 10.5 6.06M19 11a7 7 0 0 1-.6 2.8M12 18v3" />
    </>,
  ),
  safety: icon(
    <>
      <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z" />
      <path d="m9 12 2 2 4-4" />
    </>,
  ),
  calendar: icon(
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>,
  ),
  notice: icon(
    <>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </>,
  ),
  playback: icon(
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
      <path d="m9 8 4 2.5L9 13z" />
    </>,
  ),
  screen: icon(
    <>
      <rect x="2" y="4" width="20" height="13" rx="2" />
      <path d="M8 21h8M12 17v4" />
      <path d="M7 8h4M7 8v3M17 13h-4M17 13v-3" />
    </>,
  ),
  tabShare: icon(
    <>
      <rect x="2" y="6" width="14" height="12" rx="2" />
      <path d="M6 6V4h16v12h-6" />
      <path d="M6 10h6" />
    </>,
  ),
};

const ORDER: FeatureKey[] = [
  "menubar",
  "meetingEnd",
  "tracks",
  "reconnect",
  "safety",
  "calendar",
  "notice",
  "playback",
  "screen",
  "tabShare",
];

export default function FeaturesGrid({ dict, locale }: FeaturesGridProps) {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-t border-nk-line px-4 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-nk">
        <SectionHeading id="features-heading" eyebrow={dict.eyebrow} heading={dict.heading} />
        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ORDER.map((key) => {
            const feature = dict.items[key];
            return (
              <li key={key} className="reveal flex gap-4 rounded-nk-window border border-nk-line bg-nk-paper p-6">
                <div className="shrink-0 text-nk-accent">{ICONS[key]}</div>
                <div>
                  <h3 className="text-base font-semibold text-nk-ink">{feature.title}</h3>
                  <p className="mt-2 leading-relaxed text-nk-secondary">{withAppLabels(feature.description, locale)}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
