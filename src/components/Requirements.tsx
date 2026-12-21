import type { Dictionary, Locale } from "@/dictionaries";
import { withAppLabels } from "./appLabels";
import SectionHeading from "./SectionHeading";

interface RequirementsProps {
  dict: Dictionary["requirements"];
  locale: Locale;
}

export default function Requirements({ dict, locale }: RequirementsProps) {
  return (
    <section
      id="requirements"
      aria-labelledby="requirements-heading"
      className="border-t border-nk-line px-4 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-nk">
        <SectionHeading id="requirements-heading" eyebrow={dict.eyebrow} heading={dict.heading} />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <h3 className="text-lg font-semibold text-nk-ink">{dict.requirementsHeading}</h3>
            <dl className="mt-4 divide-y divide-nk-line border-y border-nk-line">
              {dict.items.map((item) => (
                <div key={item.term} className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-4">
                  <dt className="font-semibold text-nk-ink">{item.term}</dt>
                  <dd className="leading-relaxed text-nk-secondary">{withAppLabels(item.detail, locale)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="reveal">
            <h3 className="text-lg font-semibold text-nk-ink">{dict.limitsHeading}</h3>
            <ul className="mt-4 space-y-3">
              {dict.limits.map((limit) => (
                <li
                  key={limit}
                  className="flex gap-3 rounded-nk-window border border-nk-line bg-nk-paper p-4 leading-relaxed text-nk-secondary"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="mt-[5px] shrink-0 text-nk-muted"
                  >
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M12 7.5v5.5M12 16.5h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                  <span>{withAppLabels(limit, locale)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
