import type { Dictionary, Locale } from "@/dictionaries";
import { withAppLabels } from "./appLabels";
import SectionHeading from "./SectionHeading";

interface DataPathsProps {
  dict: Dictionary["dataPaths"];
  locale: Locale;
}

type Table = Dictionary["dataPaths"]["table"];
type Row = Table["rows"][number];

function CloudIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M7 18h10.5a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.4 9.1 4.5 4.5 0 0 0 7 18z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MacIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 20h6M12 16v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-[5px] shrink-0 text-nk-accent">
      <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Local({ row }: { row: Row }) {
  return (
    <span className="inline-flex items-start gap-2">
      <span className="mt-[5px] text-nk-accent">
        <MacIcon />
      </span>
      {row.local}
    </span>
  );
}

/** A destination off the Mac carries a cloud symbol and, for screen readers, the words saying so. */
function Connected({ row, table }: { row: Row; table: Table }) {
  if (row.connected === table.notApplicable) {
    return <span className="text-nk-muted">{row.connected}</span>;
  }
  return (
    <span className="inline-flex items-start gap-2">
      <span className="mt-[5px] text-nk-secondary">
        <CloudIcon />
      </span>
      <span>
        {row.connected}
        <span className="sr-only"> ({table.leavesMac})</span>
      </span>
    </span>
  );
}

/** One table on wide screens and one card per row on narrow ones, built from the same rows. */
export default function DataPaths({ dict, locale }: DataPathsProps) {
  const { table } = dict;
  const [stageLabel, localLabel, connectedLabel] = table.columns;

  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="border-y border-nk-line bg-nk-sidebar px-4 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-nk">
        <SectionHeading
          id="privacy-heading"
          eyebrow={dict.eyebrow}
          heading={dict.heading}
          intro={withAppLabels(dict.intro, locale)}
        />

        <div className="reveal mt-12 hidden overflow-hidden rounded-nk-window border border-nk-line bg-nk-paper md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{table.caption}</caption>
            <thead>
              <tr className="border-b border-nk-line bg-nk-canvas text-sm text-nk-secondary">
                {table.columns.map((column) => (
                  <th key={column} scope="col" className="px-5 py-3 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row.stage} className="border-b border-nk-line last:border-b-0">
                  <th scope="row" className="w-[28%] px-5 py-4 align-top font-semibold text-nk-ink">
                    {row.stage}
                  </th>
                  <td className="px-5 py-4 align-top text-nk-secondary">
                    <Local row={row} />
                  </td>
                  <td className="px-5 py-4 align-top text-nk-secondary">
                    <Connected row={row} table={table} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul aria-label={table.caption} className="mt-10 space-y-3 md:hidden">
          {table.rows.map((row) => (
            <li key={row.stage} className="rounded-nk-window border border-nk-line bg-nk-paper p-4">
              <p className="font-semibold text-nk-ink">
                <span className="sr-only">{stageLabel}: </span>
                {row.stage}
              </p>
              <dl className="mt-3 space-y-2 text-nk-secondary">
                <div>
                  <dt className="text-sm text-nk-muted">{localLabel}</dt>
                  <dd className="mt-0.5">
                    <Local row={row} />
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-nk-muted">{connectedLabel}</dt>
                  <dd className="mt-0.5">
                    <Connected row={row} table={table} />
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div className="reveal self-start rounded-nk-window border border-nk-edge bg-nk-paper p-6">
            <h3 className="text-lg font-semibold text-nk-ink">{dict.localOnly.title}</h3>
            <p className="mt-2 leading-relaxed text-nk-secondary">{withAppLabels(dict.localOnly.description, locale)}</p>
          </div>
          <ul className="reveal grid gap-3 sm:grid-cols-2">
            {dict.facts.map((fact) => (
              <li
                key={fact}
                className="flex gap-3 rounded-nk-window border border-nk-line bg-nk-paper p-4 leading-relaxed text-nk-secondary"
              >
                <CheckIcon />
                <span>{withAppLabels(fact, locale)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
