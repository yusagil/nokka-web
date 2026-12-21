import type { Dictionary } from "@/dictionaries";
import ExampleFigure from "./examples/ExampleFigure";
import { Icon, TitleBar } from "./examples/parts";

interface MinutesExampleProps {
  dict: Dictionary["how"]["steps"]["minutes"]["example"];
  badge: string;
}

/**
 * A draft of the minutes as the library shows it (Nokka/UI/MinutesOutcomeViews.swift, outcome-draft-narrow): the draft
 * notice, a decision with its supporting time, and an item still to check on another line and time, marked "확인 전"
 * (the app adds a count only above one), playing from 5 seconds before its time. A status covers every line citing the
 * same second (MinutesOutcome), so the two items never share one. The minutes are Korean on every locale; `alt` and `note` follow the page.
 */
export default function MinutesExample({ dict, badge }: MinutesExampleProps) {
  return (
    <ExampleFigure alt={dict.alt} badge={badge} caption={dict.note} className="w-full max-w-[520px]">
      <TitleBar
        title={
          <span className="inline-flex items-center gap-1.5">
            {Icon.doc}
            {dict.file}
          </span>
        }
      />
      <div className="space-y-4 p-4">
        <div className="rounded-nk-control border border-nk-line bg-nk-audio px-3 py-2.5">
          <p className="text-[13px] font-semibold text-nk-ink">{dict.bannerTitle}</p>
          <p className="mt-0.5 text-[12px] leading-snug text-nk-secondary">{dict.bannerBody}</p>
        </div>

        <p className="text-[18px] font-semibold text-nk-ink">{dict.title}</p>

        {dict.sections.map((section) => (
          <div key={section.heading}>
            <p className="text-[12px] font-semibold text-nk-secondary">{section.heading}</p>
            <ul className="mt-1.5 space-y-1.5">
              {section.items.map((item) => (
                <li key={item.text} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-nk-ink">
                  <span className="text-nk-muted">–</span>
                  <span>{item.text}</span>
                  {item.status && (
                    <span className="rounded-nk-field border border-nk-edge px-1.5 py-px text-[11px] font-medium text-nk-secondary">
                      {item.status}
                    </span>
                  )}
                  {item.cite && (
                    <span className="rounded-nk-field bg-nk-selected px-1.5 py-px font-mono text-[11px] text-nk-ink">
                      {item.cite}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex items-center gap-2 border-t border-nk-line pt-3">
          <span className="inline-flex h-7 items-center gap-1.5 rounded-nk-control border border-nk-edge bg-nk-control px-2.5 text-[12px] font-medium text-nk-ink">
            {Icon.play}
            {dict.play}
          </span>
          <span className="relative h-1 flex-1 rounded-full bg-nk-line">
            <span className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-nk-accent" />
            <span className="absolute -top-1 left-1/3 h-3 w-0.5 rounded-full bg-nk-live" />
          </span>
          <span className="font-mono text-[11px] tabular-nums text-nk-muted">00:33</span>
        </div>
      </div>
    </ExampleFigure>
  );
}
