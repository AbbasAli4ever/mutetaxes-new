import { NextRequest, NextResponse } from "next/server";

const locales = ["en", "fr", "es", "nl", "pt", "it"] as const;
type Locale = (typeof locales)[number];

// Map ISO 3166-1 alpha-2 country codes → preferred locale
const countryToLocale: Record<string, Locale> = {
  // Dutch
  NL: "nl", BE: "nl",
  // French
  FR: "fr", MC: "fr", LU: "fr", CH: "fr", // CH is multilingual but fr is a good default
  // Spanish
  ES: "es", MX: "es", AR: "es", CO: "es", CL: "es", PE: "es",
  VE: "es", EC: "es", GT: "es", CU: "es", BO: "es", DO: "es",
  HN: "es", PY: "es", SV: "es", NI: "es", CR: "es", PA: "es",
  UY: "es",
  // Portuguese
  PT: "pt", BR: "pt", AO: "pt", MZ: "pt", CV: "pt",
  // Italian
  IT: "it", SM: "it", VA: "it",
};

// Fallback: parse Accept-Language header → best matching locale
function localeFromAcceptLanguage(header: string | null): Locale {
  if (!header) return "en";
  const tags = header
    .split(",")
    .map((s) => {
      const [tag, q] = s.trim().split(";q=");
      return { tag: tag.trim().toLowerCase(), q: q ? parseFloat(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of tags) {
    const lang = tag.split("-")[0];
    if (lang === "nl") return "nl";
    if (lang === "fr") return "fr";
    if (lang === "es") return "es";
    if (lang === "pt") return "pt";
    if (lang === "it") return "it";
    if (lang === "en") return "en";
  }
  return "en";
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only redirect the bare root — let all other paths pass through
  if (pathname !== "/") return NextResponse.next();

  // 1. Try Vercel's country header (populated on Vercel Edge Network)
  const country = req.headers.get("x-vercel-ip-country")?.toUpperCase();
  let locale: Locale = country ? (countryToLocale[country] ?? null) : null as unknown as Locale;

  // 2. Fall back to Accept-Language
  if (!locale) {
    locale = localeFromAcceptLanguage(req.headers.get("accept-language"));
  }

  // English is served at root "/"
  if (locale === "en") return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/${locale}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/"],
};
