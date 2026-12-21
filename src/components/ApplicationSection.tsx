import type { Dictionary, Locale } from "@/dictionaries";
import ApplicationForm from "./ApplicationForm";
import { withAppLabels } from "./appLabels";

interface ApplicationSectionProps {
  dict: Dictionary["apply"];
  locale: Locale;
}

/** The steps stay above the form, so they are still there after the form turns into its confirmation. */
export default function ApplicationSection({ dict, locale }: ApplicationSectionProps) {
  return (
    <section
      id="apply"
      aria-labelledby="apply-heading"
      className="border-t border-nk-line px-4 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[520px] text-center">
        <h2
          id="apply-heading"
          className="text-balance text-[28px] font-semibold leading-[1.25] tracking-[-0.02em] text-nk-ink md:text-[38px] md:leading-[1.2]"
        >
          {dict.heading}
        </h2>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-nk-secondary">{dict.intro}</p>

        <div className="mt-8 text-left">
          <h3 id="apply-steps-heading" className="text-base font-semibold text-nk-ink">
            {dict.stepsHeading}
          </h3>
          <ol
            aria-labelledby="apply-steps-heading"
            className="mt-3 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-nk-accent"
          >
            {dict.steps.map((step) => (
              <li key={step} className="pl-1 text-pretty leading-relaxed text-nk-secondary">
                {withAppLabels(step, locale)}
              </li>
            ))}
          </ol>
          <p className="mt-4 leading-relaxed text-nk-secondary">
            {dict.existing}{" "}
            <a
              href={`/${locale}/updates`}
              className="inline-flex min-h-11 items-center font-semibold text-nk-accent underline underline-offset-4"
            >
              {dict.existingLink}
            </a>
          </p>
        </div>

        <noscript>
          <p className="mt-6 rounded-nk-window border border-nk-line bg-nk-paper p-4 text-left text-nk-secondary">
            {dict.noscript}
          </p>
        </noscript>

        <ApplicationForm dict={dict.form} locale={locale} className="mt-8" />
      </div>
    </section>
  );
}
