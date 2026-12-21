import type { Dictionary, Locale } from "@/dictionaries";
import { withAppLabels } from "./appLabels";
import SectionHeading from "./SectionHeading";

interface FilesExportProps {
  dict: Dictionary["files"];
  locale: Locale;
}

const FOLDER = "Nokka_2026-10-26_10-30-00/";

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-nk-control border border-nk-line bg-nk-paper px-3 py-1.5 text-sm font-medium text-nk-secondary"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** One folder per recording, with what is always there told apart from what appears once made; then the ways out. */
export default function FilesExport({ dict, locale }: FilesExportProps) {
  return (
    <section id="files" aria-labelledby="files-heading" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-nk items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading id="files-heading" eyebrow={dict.eyebrow} heading={dict.heading} intro={dict.intro} />

          <h3 className="mt-10 text-base font-semibold text-nk-ink">{dict.formatsHeading}</h3>
          <Chips items={dict.formats} />
          <h3 className="mt-6 text-base font-semibold text-nk-ink">{dict.sendHeading}</h3>
          <Chips items={dict.send} />
          <p className="mt-4 leading-relaxed text-nk-secondary">{dict.formatsNote}</p>

          <h3 className="mt-8 text-base font-semibold text-nk-ink">{dict.agentsHeading}</h3>
          <p className="mt-2 leading-relaxed text-nk-secondary">{withAppLabels(dict.agents, locale)}</p>
        </div>

        <figure className="reveal overflow-hidden rounded-nk-window border border-nk-line bg-nk-paper lg:mt-10">
          <figcaption className="border-b border-nk-line bg-nk-sidebar px-5 py-3 text-sm text-nk-secondary">
            {dict.treeLabel}
          </figcaption>
          <div className="overflow-x-auto px-5 py-5">
            <p className="font-mono text-sm text-nk-ink">{FOLDER}</p>
            <ul className="mt-2 space-y-3">
              {dict.tree.map((entry, i) => (
                <li key={entry.name} className="flex gap-3 font-mono text-sm">
                  <span aria-hidden="true" className="shrink-0 whitespace-pre text-nk-muted">
                    {i === dict.tree.length - 1 ? "└──" : "├──"}
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="break-all text-nk-ink">{entry.name}</span>
                      <span className="rounded-nk-field border border-nk-edge px-1.5 font-sans text-xs font-medium text-nk-secondary">
                        {entry.when}
                      </span>
                    </span>
                    <span className="mt-0.5 block font-sans text-sm text-nk-muted">{entry.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </figure>
      </div>
    </section>
  );
}
