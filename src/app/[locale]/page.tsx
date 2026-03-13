import { notFound } from "next/navigation";
import { locales, getTranslation, type Locale } from "@/lib/translations";
import LandingPage from "@/components/LandingPage";

interface Props {
  params: { locale: string };
}

export function generateStaticParams() {
  return locales.filter((locale) => locale !== "en").map((locale) => ({ locale }));
}

export default function LocalePage({ params }: Props) {
  const locale = params.locale as Locale;
  if (!locales.includes(locale)) notFound();

  const t = getTranslation(locale);

  return <LandingPage t={t} locale={locale} />;
}
