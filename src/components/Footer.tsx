import Image from "next/image";
import type { Dictionary, Locale } from "@/dictionaries";
import { ISSUES_URL } from "@/lib/links";

interface FooterProps {
  dict: Dictionary["footer"];
  locale: Locale;
}

const linkClass =
  "inline-flex min-h-11 items-center font-medium text-nk-secondary underline-offset-4 hover:text-nk-ink hover:underline";

/** Existing users reach the update notice from here without going through the request form. */
export default function Footer({ dict, locale }: FooterProps) {
  return (
    <footer className="border-t border-nk-line bg-nk-sidebar">
      <div className="mx-auto flex max-w-nk flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between md:px-8">
        <div className="flex items-center gap-3 text-nk-muted">
          {/* Under 40px the three-line symbol becomes the glyph (brand README); the copyright names Nokka. */}
          <Image src="/brand/glyph.svg" alt="" width={20} height={20} className="dark:hidden" />
          <Image src="/brand/glyph-on-dark.svg" alt="" width={20} height={20} className="hidden dark:block" />
          <span>{dict.copyright}</span>
        </div>
        <nav aria-label={dict.linksLabel}>
          <ul className="flex flex-wrap items-center gap-x-6">
            <li>
              <a href={`/${locale}/updates`} className={linkClass}>
                {dict.updates}
              </a>
            </li>
            <li>
              <a href={ISSUES_URL} className={linkClass}>
                {dict.contact}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
