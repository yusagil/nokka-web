import type { ReactNode } from "react";
import type { Dictionary, Locale } from "@/dictionaries";
import { withAppLabels } from "./appLabels";
import ExampleFigure from "./examples/ExampleFigure";
import LiveWindowExample from "./examples/LiveWindowExample";
import MeetingEndExample from "./examples/MeetingEndExample";
import PrepareExample from "./examples/PrepareExample";
import RecallExample from "./examples/RecallExample";
import MinutesExample from "./MinutesExample";
import SectionHeading from "./SectionHeading";

interface WorkflowProps {
  dict: Dictionary["how"];
  example: Dictionary["example"];
  locale: Locale;
}

interface StepProps {
  index: number;
  label: string;
  title: string;
  description: string;
  points: string[];
  media: ReactNode;
  locale: Locale;
}

/** Text first, then its screen: side by side on wide screens, the screen after the text on narrow ones. */
function Step({ index, label, title, description, points, media, locale }: StepProps) {
  const number = String(index + 1).padStart(2, "0");
  const flipped = index % 2 === 1;

  return (
    <li className="reveal grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={flipped ? "lg:order-2" : undefined}>
        <p className="flex items-center gap-3 text-sm font-semibold text-nk-accent">
          <span className="font-mono tabular-nums">{number}</span>
          <span aria-hidden="true" className="h-px w-6 bg-nk-line" />
          {label}
        </p>
        <h3 className="mt-3 text-balance text-[24px] font-semibold leading-[1.3] tracking-[-0.02em] text-nk-ink md:text-[28px]">
          {title}
        </h3>
        <p className="mt-4 leading-relaxed text-nk-secondary">{withAppLabels(description, locale)}</p>
        <ul className="mt-6 space-y-3">
          {points.map((point) => (
            <li key={point} className="flex gap-3 leading-relaxed text-nk-secondary">
              <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-nk-accent" />
              <span>{withAppLabels(point, locale)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={`flex flex-col items-center gap-8 lg:sticky lg:top-24 ${flipped ? "lg:order-1" : ""}`}>
        {media}
      </div>
    </li>
  );
}

export default function Workflow({ dict, example, locale }: WorkflowProps) {
  const { record, transcribe, minutes, recall } = dict.steps;
  const caption = (text: string) => withAppLabels(text, locale);

  const steps: Omit<StepProps, "index" | "locale">[] = [
    {
      ...record,
      media: (
        <>
          <ExampleFigure
            alt={record.imageAlt}
            badge={example.badge}
            caption={caption(record.imageCaption)}
            className="w-full max-w-[460px]"
          >
            <PrepareExample />
          </ExampleFigure>
          <ExampleFigure
            alt={record.cardAlt}
            badge={example.badge}
            caption={caption(record.cardCaption)}
            className="w-full max-w-[360px]"
          >
            <MeetingEndExample />
          </ExampleFigure>
        </>
      ),
    },
    {
      ...transcribe,
      media: (
        <ExampleFigure
          alt={transcribe.imageAlt}
          badge={example.badge}
          caption={caption(transcribe.imageCaption)}
          className="w-full max-w-[560px]"
        >
          <LiveWindowExample naming />
        </ExampleFigure>
      ),
    },
    {
      ...minutes,
      media: <MinutesExample dict={minutes.example} badge={example.badge} />,
    },
    {
      ...recall,
      media: (
        <ExampleFigure
          alt={recall.imageAlt}
          badge={example.badge}
          caption={caption(recall.imageCaption)}
          className="w-full max-w-[480px]"
        >
          <RecallExample />
        </ExampleFigure>
      ),
    },
  ];

  return (
    <section id="how" aria-labelledby="how-heading" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-nk">
        <SectionHeading id="how-heading" eyebrow={dict.eyebrow} heading={dict.heading} intro={dict.intro} />
        <p className="mt-4 max-w-[680px] text-sm text-nk-muted">{example.note}</p>
        <ol className="mt-14 space-y-24 md:mt-20 md:space-y-32">
          {steps.map((step, i) => (
            <Step key={step.label} index={i} locale={locale} {...step} />
          ))}
        </ol>
      </div>
    </section>
  );
}
