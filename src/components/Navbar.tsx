import Image from "next/image";
import type { Dictionary, Locale } from "@/dictionaries";

interface NavbarProps {
  dict: Dictionary["nav"];
  locale: Locale;
  /** The page after the locale (e.g. "/updates"); empty on the home page. Elsewhere the section links lead home. */
  path?: string;
}

const LOCALE_LABELS: Record<Locale, string> = { en: "EN", ko: "한국어" };

/**
 * The brand's web lockup (docs/assets/brand/nokka-logo/web): the wordmark already says Nokka, so no text sits beside
 * it. One file per appearance; the hidden one is not loaded (lazy, display: none). Decorative: whatever holds it
 * names it (the home link's aria-label), so the name never depends on which of the two is shown.
 */
export function Logo({ height }: { height: number }) {
  const width = Math.round((height * 436) / 129);
  return (
    <>
      <Image src="/brand/logo.svg" alt="" width={width} height={height} className="dark:hidden" />
      <Image src="/brand/logo-on-dark.svg" alt="" width={width} height={height} className="hidden dark:block" />
    </>
  );
}

export default function Navbar({ dict, locale, path = "" }: NavbarProps) {
  const otherLocale: Locale = locale === "en" ? "ko" : "en";
  const home = path ? `/${locale}` : "";
  const links = [
    { href: `${home}#how`, label: dict.how },
    { href: `${home}#privacy`, label: dict.privacy },
    { href: `${home}#requirements`, label: dict.requirements },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-nk-line/70 bg-nk-canvas/85 backdrop-blur-[12px]">
      <nav
        aria-label={dict.label}
        className="mx-auto flex h-14 max-w-nk items-center justify-between gap-4 px-4 md:px-8"
      >
        <a href={`/${locale}`} aria-label={dict.home} className="flex min-h-11 items-center rounded-nk-control">
          <Logo height={26} />
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center text-sm font-medium text-nk-secondary transition-colors duration-100 hover:text-nk-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <div role="group" aria-label={dict.languageLabel} className="flex items-center text-sm">
            <span aria-current="true" className="font-semibold text-nk-ink">
              {LOCALE_LABELS[locale]}
            </span>
            <span aria-hidden="true" className="px-1.5 text-nk-muted">
              |
            </span>
            <a
              href={`/${otherLocale}${path}`}
              lang={otherLocale}
              hrefLang={otherLocale}
              className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 font-medium text-nk-secondary underline-offset-4 transition-colors duration-100 hover:text-nk-ink hover:underline"
            >
              {LOCALE_LABELS[otherLocale]}
            </a>
          </div>
          {/* Desktop only: on phones the hero button is the way in. */}
          <a
            href={`${home}#apply`}
            className="hidden h-11 items-center rounded-nk-control bg-nk-action px-4 text-sm font-semibold text-nk-on-action transition-colors duration-150 hover:bg-nk-action-hover md:inline-flex"
          >
            {dict.apply}
          </a>
        </div>
      </nav>
    </header>
  );
}
