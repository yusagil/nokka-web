import type { Dictionary, Locale } from "@/dictionaries";
import { withAppLabels } from "./appLabels";
import ExampleFigure from "./examples/ExampleFigure";
import LiveWindowExample from "./examples/LiveWindowExample";

interface HeroProps {
  dict: Dictionary["hero"];
  example: Dictionary["example"];
  locale: Locale;
}

// Load sequence (DESIGN_REQUIREMENTS §4): CSS only, so the hero is visible without JavaScript.
const rise = (delay: number) => ({ animationDelay: `${delay}ms` });

/** One column: what Nokka is, the way in, and the live window it is about. */
export default function Hero({ dict, example, locale }: HeroProps) {
  return (
    <section aria-labelledby="hero-heading" className="px-4 pb-16 pt-28 md:px-8 md:pb-24 md:pt-36">
      <div className="mx-auto flex max-w-nk flex-col items-center text-center">
        <p
          className="motion-safe:animate-rise inline-flex items-center gap-2 rounded-full border border-nk-line bg-nk-paper px-3 py-1 text-sm font-medium text-nk-secondary"
          style={rise(0)}
        >
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-nk-live" />
          {dict.eyebrow}
        </p>
        <h1
          id="hero-heading"
          className="motion-safe:animate-rise mt-6 max-w-[800px] whitespace-pre-line text-balance text-[34px] font-semibold leading-[1.2] tracking-[-0.025em] text-nk-ink md:text-[44px] lg:text-[54px] lg:leading-[1.15]"
          style={rise(100)}
        >
          {dict.headline}
        </h1>
        <p
          className="motion-safe:animate-rise mt-5 max-w-[640px] text-pretty text-lg leading-relaxed text-nk-secondary"
          style={rise(200)}
        >
          {dict.subheadline}
        </p>

        <div
          className="motion-safe:animate-rise mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
          style={rise(300)}
        >
          <a
            href="#apply"
            className="inline-flex h-12 items-center justify-center rounded-nk-control bg-nk-action px-7 text-base font-semibold text-nk-on-action transition-colors duration-150 hover:bg-nk-action-hover"
          >
            {dict.cta}
          </a>
          <a
            href="#how"
            className="inline-flex h-12 items-center justify-center rounded-nk-control border border-nk-edge px-6 text-base font-medium text-nk-ink transition-colors duration-150 hover:bg-nk-paper"
          >
            {dict.secondary}
            <span aria-hidden="true" className="ml-1.5">
              ↓
            </span>
          </a>
        </div>

        <ul
          className="motion-safe:animate-rise mt-5 flex flex-wrap justify-center gap-x-2 text-sm text-nk-muted"
          style={rise(300)}
        >
          {dict.meta.map((item, i) => (
            <li key={item} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">·</span>}
              {item}
            </li>
          ))}
        </ul>

        <ExampleFigure
          alt={dict.screenshotAlt}
          badge={example.badge}
          caption={
            <>
              {withAppLabels(dict.caption, locale)} {example.note}
            </>
          }
          className="mt-14 w-full max-w-[880px] md:mt-16"
        >
          <LiveWindowExample />
        </ExampleFigure>
      </div>
    </section>
  );
}
