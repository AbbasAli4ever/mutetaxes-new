import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/translations";
import type { Metadata } from "next";

interface Props {
  children: React.ReactNode;
  params: { locale: string };
}

const localeMeta: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "MuteTaxes – Legally Keep 90% More of What Your Business Earns",
    description:
      "Restructure through Hong Kong and slash your tax bill from 25–40% to nearly zero. Done-for-you setup in under 3 weeks.",
  },
  fr: {
    title: "MuteTaxes – Conservez légalement 90% de plus de vos revenus",
    description:
      "Restructurez via Hong Kong et réduisez votre charge fiscale de 25–40% à quasiment zéro. Mise en place en moins de 3 semaines.",
  },
  es: {
    title: "MuteTaxes – Conserva legalmente el 90% más de tus ingresos",
    description:
      "Reestructúrate a través de Hong Kong y reduce tu carga fiscal del 25–40% a casi cero. Configuración lista en menos de 3 semanas.",
  },
  nl: {
    title: "MuteTaxes – Behoud legaal 90% meer van je bedrijfsinkomsten",
    description:
      "Herstructureer via Hongkong en verlaag je belastingdruk van 25–40% naar vrijwel nul. Kant-en-klaar in minder dan 3 weken.",
  },
  pt: {
    title: "MuteTaxes – Mantenha legalmente 90% a mais do que seu negócio gera",
    description:
      "Reestruture-se através de Hong Kong e reduza sua carga tributária de 25–40% para quase zero. Configuração completa em menos de 3 semanas.",
  },
  it: {
    title: "MuteTaxes – Trattieni legalmente il 90% in più dei tuoi guadagni",
    description:
      "Ristruttura attraverso Hong Kong e riduci il carico fiscale dal 25–40% a quasi zero. Tutto configurato in meno di 3 settimane.",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = params.locale as Locale;
  if (!locales.includes(locale)) return {};
  return {
    ...(localeMeta[locale] ?? localeMeta.en),
    icons: { icon: "/fevicon.png" },
  };
}

export function generateStaticParams() {
  return locales.filter((locale) => locale !== "en").map((locale) => ({ locale }));
}

export default function LocaleLayout({ children, params }: Props) {
  const locale = params.locale as Locale;
  if (!locales.includes(locale)) notFound();

  return <>{children}</>;
}
