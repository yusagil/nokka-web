import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/dictionaries";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Workflow from "@/components/Workflow";
import DataPaths from "@/components/DataPaths";
import FilesExport from "@/components/FilesExport";
import FeaturesGrid from "@/components/FeaturesGrid";
import Requirements from "@/components/Requirements";
import ApplicationSection from "@/components/ApplicationSection";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/links";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);

  // The product, on the home page only. inLanguage is the app's language (its interface is Korean on every locale);
  // the page's own language is in <html lang> and hreflang.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Nokka",
    operatingSystem: "macOS 14 or later",
    softwareRequirements: "Apple silicon Mac, macOS 14 Sonoma or later",
    applicationCategory: "BusinessApplication",
    url: `${SITE_URL}/${locale}`,
    inLanguage: "ko",
    description: dict.meta.description,
  };

  return (
    <>
      <Navbar dict={dict.nav} locale={locale} />
      <main id="main-content" className="flex-1">
        <Hero dict={dict.hero} example={dict.example} locale={locale} />
        <Workflow dict={dict.how} example={dict.example} locale={locale} />
        <DataPaths dict={dict.dataPaths} locale={locale} />
        <FilesExport dict={dict.files} locale={locale} />
        <FeaturesGrid dict={dict.features} locale={locale} />
        <Requirements dict={dict.requirements} locale={locale} />
        <ApplicationSection dict={dict.apply} locale={locale} />
      </main>
      <Footer dict={dict.footer} locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
