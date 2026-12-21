import type { Dictionary, Locale } from "@/dictionaries";
import { withAppLabels } from "./appLabels";

interface UpdateNoticeProps {
  dict: Dictionary["updates"];
  locale: Locale;
}

const sectionClass = "border-t border-nk-line px-4 py-14 md:px-8 md:py-20";
const headingClass =
  "text-balance text-[24px] font-semibold leading-[1.3] tracking-[-0.02em] text-nk-ink md:text-[28px] md:leading-[1.25]";
const bodyClass = "text-pretty text-base leading-relaxed text-nk-secondary";

/**
 * The page the old app's update window opens with '더 알아보기…' (the notice and the bridge both link here): how
 * updates now work and how to register a Mac. It names no installer, file or private channel, and works without
 * JavaScript.
 */
export default function UpdateNotice({ dict, locale }: UpdateNoticeProps) {
  return (
    <>
      <section aria-labelledby="updates-heading" className="px-4 pb-14 pt-28 md:px-8 md:pb-20 md:pt-36">
        <div className="mx-auto max-w-[720px]">
          <p className="text-sm font-semibold tracking-wide text-nk-accent">{dict.eyebrow}</p>
          <h1
            id="updates-heading"
            className="mt-3 text-balance text-[32px] font-semibold leading-[1.2] tracking-[-0.025em] text-nk-ink md:text-[44px] md:leading-[1.15]"
          >
            {dict.heading}
          </h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-nk-secondary">{withAppLabels(dict.intro, locale)}</p>
        </div>
      </section>

      <section aria-labelledby="updates-check-heading" className={sectionClass}>
        <div className="mx-auto max-w-[720px]">
          <h2 id="updates-check-heading" className={headingClass}>
            {dict.check.heading}
          </h2>
          <p className={`mt-4 ${bodyClass}`}>{withAppLabels(dict.check.intro, locale)}</p>
          <dl className="mt-6 divide-y divide-nk-line border-y border-nk-line">
            {dict.check.cases.map((item) => (
              <div key={item.term} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-4">
                <dt className="font-semibold text-nk-ink">{item.term}</dt>
                <dd className={bodyClass}>{withAppLabels(item.detail, locale)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="register" aria-labelledby="updates-register-heading" className={sectionClass}>
        <div className="mx-auto max-w-[720px]">
          <h2 id="updates-register-heading" className={headingClass}>
            {dict.register.heading}
          </h2>
          <ol className="mt-6 list-decimal space-y-4 pl-6 marker:font-semibold marker:text-nk-accent">
            {dict.register.steps.map((step) => (
              <li key={step} className={`pl-2 ${bodyClass}`}>
                {withAppLabels(step, locale)}
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-nk-window border border-nk-line bg-nk-paper p-5">
            <h3 className="text-base font-semibold text-nk-ink">{dict.register.notesHeading}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-nk-muted">
              {dict.register.notes.map((note) => (
                <li key={note} className={bodyClass}>
                  {withAppLabels(note, locale)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="change" aria-labelledby="updates-change-heading" className={sectionClass}>
        <div className="mx-auto max-w-[720px]">
          <h2 id="updates-change-heading" className={headingClass}>
            {dict.change.heading}
          </h2>
          <ul className="mt-6 list-disc space-y-3 pl-5 marker:text-nk-muted">
            {dict.change.items.map((item) => (
              <li key={item} className={bodyClass}>
                {withAppLabels(item, locale)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="installer" aria-labelledby="updates-installer-heading" className={sectionClass}>
        <div className="mx-auto max-w-[720px]">
          <h2 id="updates-installer-heading" className={headingClass}>
            {dict.installer.heading}
          </h2>
          {dict.installer.body.map((paragraph) => (
            <p key={paragraph} className={`mt-4 ${bodyClass}`}>
              {withAppLabels(paragraph, locale)}
            </p>
          ))}
        </div>
      </section>

      <section aria-labelledby="updates-apply-heading" className={sectionClass}>
        <div className="mx-auto max-w-[720px]">
          <h2 id="updates-apply-heading" className={headingClass}>
            {dict.apply.heading}
          </h2>
          <p className={`mt-4 ${bodyClass}`}>{withAppLabels(dict.apply.body, locale)}</p>
          <a
            href={`/${locale}#apply`}
            className="mt-6 inline-flex h-11 items-center rounded-nk-control bg-nk-action px-5 text-sm font-semibold text-nk-on-action transition-colors duration-150 hover:bg-nk-action-hover"
          >
            {dict.apply.link}
          </a>
        </div>
      </section>
    </>
  );
}
