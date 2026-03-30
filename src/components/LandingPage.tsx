"use client";

import { useState } from "react";
import Link from "next/link";
import { Translation } from "@/lib/translations";
import { type Locale, locales } from "@/lib/translations";

interface Props {
  t: Translation;
  locale: Locale;
}

const localeLabels: Record<Locale, string> = {
  en: "EN", fr: "FR", es: "ES", nl: "NL", pt: "PT", it: "IT",
};

const localeHrefs: Record<Locale, string> = {
  en: "/", fr: "/fr", es: "/es", nl: "/nl", pt: "/pt", it: "/it",
};

export default function LandingPage({ t, locale }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localeDropdownOpen, setLocaleDropdownOpen] = useState(false);
  const [calendlyOpen, setCalendlyOpen] = useState(false);

  return (
    <>
      {/* ── NAV ──────────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[rgba(10,10,10,0.92)] backdrop-blur-md border-b border-border px-6 py-4">
        <div className="max-w-[1100px] mx-auto flex items-center justify-between">
          <img src="/logo.svg" alt="MuteTaxes" className="h-8 w-auto" />

          {/* Desktop */}
          <div className="hidden sm:flex items-center gap-5">
            {/* Custom locale dropdown */}
            <div className="relative">
              <button
                onClick={() => setLocaleDropdownOpen((o) => !o)}
                className="flex items-center gap-1.5 font-body text-xs font-medium tracking-wider text-text-primary border border-accent/40 bg-accent/10 hover:bg-accent/20 hover:border-accent/70 px-3 py-3 rounded-md transition-all"
              >
                {localeLabels[locale]}
                <svg className={`w-3 h-3 transition-transform duration-200 ${localeDropdownOpen ? "rotate-180" : ""}`} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 4l4 4 4-4"/></svg>
              </button>
              {localeDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-28 bg-bg-card border border-border rounded-lg shadow-xl overflow-hidden z-50">
                  {locales.map((loc) => (
                    <Link
                      key={loc}
                      href={localeHrefs[loc]}
                      onClick={() => setLocaleDropdownOpen(false)}
                      className={`flex items-center justify-between px-3 py-2 font-body text-xs font-medium tracking-wider transition-colors ${
                        locale === loc
                          ? "text-accent bg-accent/10"
                          : "text-text-muted hover:text-text-primary hover:bg-bg-secondary"
                      }`}
                    >
                      {localeLabels[loc]}
                      {locale === loc && <span className="text-accent text-[0.65rem]">✓</span>}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => setCalendlyOpen(true)}
              className="font-body font-bold text-sm bg-accent text-bg-primary px-5 py-2.5 rounded-md transition-all hover:opacity-90 hover:-translate-y-px whitespace-nowrap cursor-pointer"
            >
              {t.nav_cta}
            </button>
          </div>

          {/* Mobile: hamburger */}
          <button
            className="sm:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-text-primary transition-all duration-200 ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-text-primary transition-all duration-200 ${mobileMenuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-text-primary transition-all duration-200 ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-border mt-4 pt-4 pb-3 flex flex-col gap-3 max-w-[1100px] mx-auto">
            {/* Custom locale list */}
            <div className="bg-bg-card border border-border rounded-lg overflow-hidden">
              {locales.map((loc) => (
                <Link
                  key={loc}
                  href={localeHrefs[loc]}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-2.5 font-body text-sm font-medium tracking-wider border-b border-border last:border-b-0 transition-colors ${
                    locale === loc
                      ? "text-accent bg-accent/10"
                      : "text-text-muted hover:text-text-primary hover:bg-bg-secondary"
                  }`}
                >
                  {localeLabels[loc]}
                  {locale === loc && <span className="text-accent text-xs">✓</span>}
                </Link>
              ))}
            </div>
            <button
              onClick={() => { setMobileMenuOpen(false); setCalendlyOpen(true); }}
              className="font-body font-bold text-sm bg-accent text-bg-primary px-5 py-3 rounded-md text-center transition-all hover:opacity-90 cursor-pointer"
            >
              {t.nav_cta}
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center text-center overflow-hidden bg-bg-primary pt-32 pb-24 px-6">
        {/* glow */}
        <div className="pointer-events-none absolute -top-48 -right-48 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(200,255,62,0.12)_0%,transparent_70%)]" />
        <div className="relative z-10 max-w-[900px] mx-auto">
          {/* eyebrow */}
          <div className="inline-flex items-center gap-2 bg-bg-card border border-border text-text-secondary font-body text-[0.82rem] font-medium px-5 py-2 rounded-full mb-10 animate-[fadeDown_0.8s_ease-out]">
            <span className="w-2 h-2 rounded-full bg-accent shrink-0 animate-[pulse_2s_infinite]" />
            {t.hero_eyebrow}
          </div>
          {/* h1 */}
          <h1 className="font-display font-semibold leading-[1.15] tracking-tight mb-7 text-text-primary text-[clamp(2.4rem,5.5vw,4.2rem)] animate-[fadeUp_0.8s_ease-out_0.15s_both]">
            {t.hero_h1_pre}{" "}
            <span className="text-accent italic">{t.hero_h1_highlight}</span>{" "}
            {t.hero_h1_post}
          </h1>
          {/* sub */}
          <p className="font-body text-text-secondary max-w-[640px] mx-auto mb-10 leading-[1.75] text-[clamp(1.05rem,2vw,1.2rem)] animate-[fadeUp_0.8s_ease-out_0.3s_both]">
            {t.hero_sub}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href="https://api.whatsapp.com/send?phone=447853878323&text=Hi%20MuteTaxes!%20I%20run%20an%20online%20business%20and%20I%27m%20currently%20paying%20a%20lot%20in%20taxes.%20I%27m%20interested%20in%20reducing%20my%20taxes.%20Can%20you%20help%20me%20find%20out%20how%20much%20I%20could%20save%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-body font-bold border-2 border-[#25D366] text-[#25D366] bg-[#25D366]/10 hover:bg-[#25D366]/20 px-7 py-4 rounded-lg text-base transition-all hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              {t.whatsapp_cta}
            </a>
            <button
              onClick={() => setCalendlyOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-body font-bold bg-accent text-bg-primary px-7 py-4 rounded-lg text-base transition-all hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(200,255,62,0.2)] cursor-pointer"
            >
              {t.book_cta}
            </button>
          </div>
          <p className="mt-3.5 font-body text-xs text-text-muted">{t.hero_micro}</p>
        </div>
      </section>

      {/* ── PAIN ─────────────────────────────────────────────────────────── */}
      <section className="bg-bg-secondary py-24 px-6">
        <div className="max-w-[800px] mx-auto">
          {/* label */}
          <span className="inline-block font-body text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-accent border border-accent/25 rounded px-2.5 py-1 mb-4">
            {t.pain_label}
          </span>
          <h2 className="font-display font-semibold text-text-primary tracking-tight leading-snug mb-8 max-w-[750px] text-[clamp(1.8rem,4vw,2.8rem)]">
            {t.pain_h2_pre}{" "}
            <span className="line-through text-red-flag decoration-red-flag decoration-2">
              {t.pain_h2_strike}
            </span>{" "}
            {t.pain_h2_post}
          </h2>
          <p className="font-body text-text-secondary max-w-[680px] mb-5 text-[1.02rem] leading-relaxed">{t.pain_p1}</p>
          <p className="font-body max-w-[680px] mb-5 text-[1.02rem] leading-relaxed">
            <strong className="text-text-primary font-semibold">{t.pain_p2}</strong>
          </p>
          <p className="font-body text-text-secondary max-w-[680px] mb-5 text-[1.02rem] leading-relaxed">{t.pain_p3}</p>

          {/* Tax comparison */}
          <div className="grid grid-cols-[1fr_auto_1fr] gap-6 my-12 items-center max-sm:grid-cols-1 max-sm:gap-3">
            {/* bad */}
            <div className="bg-[rgba(255,75,75,0.04)] border border-[rgba(255,75,75,0.3)] rounded-xl p-8 text-center flex flex-col items-center gap-3">
              <div className="font-body text-[0.7rem] font-semibold tracking-widest uppercase text-red-flag">{t.pain_box_bad_label}</div>
              <div className="font-display font-bold text-[3rem] leading-none text-red-flag">{t.pain_box_bad_number}</div>
              <div className="font-body text-[0.85rem] text-text-muted leading-snug">{t.pain_box_bad_detail}</div>
            </div>
            {/* arrow */}
            <div className="text-[2rem] text-text-muted text-center max-sm:rotate-90">→</div>
            {/* good */}
            <div className="bg-[rgba(200,255,62,0.04)] border border-[rgba(200,255,62,0.25)] rounded-xl p-8 text-center flex flex-col items-center gap-3">
              <div className="font-display font-bold text-[3rem] leading-none text-accent">{t.pain_box_good_number}</div>
              <div className="font-body text-[0.7rem] font-semibold tracking-widest uppercase text-accent">{t.pain_box_good_label}</div>
              <div className="font-body text-[0.85rem] text-text-muted leading-snug">{t.pain_box_good_detail}</div>
            </div>
          </div>

          <p className="font-body max-w-[680px] text-[1.02rem] leading-relaxed">
            <strong className="text-text-primary font-semibold">{t.pain_p4}</strong>
          </p>
        </div>
      </section>

      {/* ── MECHANISM ────────────────────────────────────────────────────── */}
      <section className="bg-bg-primary py-24 px-6">
        <div className="max-w-[800px] mx-auto">
          <span className="inline-block font-body text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-accent border border-accent/25 rounded px-2.5 py-1 mb-4">
            {t.mech_label}
          </span>
          <h2 className="font-display font-semibold text-text-primary tracking-tight leading-snug mb-5 max-w-[700px] text-[clamp(1.8rem,4vw,2.6rem)]">
            {t.mech_h2}
          </h2>
          <p className="font-body text-text-secondary max-w-[680px] mb-14 text-[1.05rem] leading-[1.75]">
            {t.mech_lead}
          </p>
          <div className="grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-5">
            {t.mech_cards.map((card, i) => (
              <div
                key={i}
                className="bg-bg-card border border-border rounded-xl p-7 transition-all duration-200 hover:border-accent/20 hover:-translate-y-0.5"
              >
                <span className="block text-[1.8rem] mb-3.5">{card.icon}</span>
                <h3 className="font-body font-bold text-text-primary text-base mb-2">{card.h3}</h3>
                <p className="font-body text-text-secondary text-[0.9rem] leading-[1.65]">{card.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUALIFIER ────────────────────────────────────────────────────── */}
      <section className="bg-bg-secondary py-24 px-6">
        <div className="max-w-[800px] mx-auto">
          <span className="inline-block font-body text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-accent border border-accent/25 rounded px-2.5 py-1 mb-4">
            {t.qual_label}
          </span>
          <h2 className="font-display font-semibold text-text-primary tracking-tight leading-snug mb-3 text-[clamp(1.8rem,4vw,2.6rem)]">
            {t.qual_h2}
          </h2>
          <p className="font-body text-text-secondary text-[1.02rem] mb-9 max-w-[560px]">{t.qual_sub}</p>
          <ul className="list-none mb-10">
            {t.qual_items.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 py-3.5 border-b border-border last:border-b-0 font-body text-text-secondary text-base leading-relaxed"
              >
                <span className="shrink-0 mt-0.5 w-6 h-6 rounded-md bg-accent/10 border border-accent/30 text-accent flex items-center justify-center text-[0.7rem] font-bold font-display">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
            <a
              href="https://api.whatsapp.com/send?phone=447853878323&text=Hi%20MuteTaxes!%20I%20run%20an%20online%20business%20and%20I%27m%20currently%20paying%20a%20lot%20in%20taxes.%20I%27m%20interested%20in%20reducing%20my%20taxes.%20Can%20you%20help%20me%20find%20out%20how%20much%20I%20could%20save%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-body font-bold border-2 border-[#25D366] text-[#25D366] bg-[#25D366]/10 hover:bg-[#25D366]/20 px-7 py-4 rounded-lg text-base transition-all hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              {t.whatsapp_cta}
            </a>
            <button
              onClick={() => setCalendlyOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-body font-bold bg-accent text-bg-primary px-7 py-4 rounded-lg text-base transition-all hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(200,255,62,0.2)] cursor-pointer"
            >
              {t.book_cta}
            </button>
          </div>
        </div>
      </section>

      {/* ── PROOF ────────────────────────────────────────────────────────── */}
      <section className="bg-bg-primary py-24 px-6">
        <div className="max-w-[900px] mx-auto">
          <span className="inline-block font-body text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-accent border border-accent/25 rounded px-2.5 py-1 mb-4">
            {t.proof_label}
          </span>
          <h2 className="font-display font-semibold text-text-primary tracking-tight mb-12 text-[clamp(1.8rem,4vw,2.4rem)]">
            {t.proof_h2}
          </h2>

          {/* Stats */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5 mb-16 max-sm:grid-cols-1">
            {t.stats.map((s, i) => (
              <div key={i} className="bg-bg-card border border-border rounded-xl py-8 px-7 text-center">
                <div className="font-display font-bold text-accent text-[2.4rem] leading-none mb-2">{s.num}</div>
                <div className="font-body text-text-secondary text-[0.85rem] leading-snug">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
            {t.testimonials.map((tm, i) => (
              <div key={i} className="bg-bg-card border border-border rounded-xl p-7">
                <p className="font-body text-text-secondary text-[0.93rem] leading-[1.7] mb-5 italic">{tm.text}</p>
                <div className="flex items-center gap-3">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-accent/10 border border-accent/20 text-accent font-body text-[0.78rem] font-bold flex items-center justify-center">
                    {tm.initials}
                  </div>
                  <div>
                    <div className="font-body font-bold text-text-primary text-[0.9rem]">{tm.name}</div>
                    <div className="font-body text-text-muted text-[0.78rem] mt-0.5">{tm.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────────────────────── */}
      <section className="bg-bg-secondary py-24 px-6">
        <div className="max-w-[850px] mx-auto">
          <span className="inline-block font-body text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-accent border border-accent/25 rounded px-2.5 py-1 mb-4">
            {t.process_label}
          </span>
          <h2 className="font-display font-semibold text-text-primary tracking-tight mb-3 text-[clamp(1.8rem,4vw,2.6rem)]">
            {t.process_h2}
          </h2>
          <p className="font-body text-text-secondary text-[1.02rem] max-w-[580px] mb-14">{t.process_sub}</p>
          <div className="flex flex-col divide-y divide-border">
            {t.steps.map((step, i) => (
              <div key={i} className="flex items-start gap-6 py-8">
                <div className="shrink-0 w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center font-display font-bold text-accent text-[1.1rem]">
                  {step.num}
                </div>
                <div>
                  <h3 className="font-body font-bold text-text-primary text-[1.05rem] mb-2">{step.h3}</h3>
                  <p className="font-body text-text-secondary text-[0.9rem] leading-[1.65]">{step.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section id="book" className="relative bg-bg-primary text-center overflow-hidden py-24 px-6">
        {/* glow */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(200,255,62,0.12)_0%,transparent_65%)]" />
        <div className="relative z-10 max-w-[700px] mx-auto">
          {/* urgency */}
          <div className="inline-flex items-center gap-2 bg-red-flag/10 border border-red-flag/20 text-red-flag font-body text-[0.82rem] font-medium px-5 py-2 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-red-flag shrink-0 animate-[pulse_1.5s_infinite]" />
            {t.urgency}
          </div>
          <h2 className="font-display font-semibold text-text-primary tracking-tight leading-snug max-w-[700px] mx-auto mb-5 text-[clamp(2rem,4.5vw,3rem)]">
            {t.cta_h2_pre}{" "}
            <span className="text-accent italic">{t.cta_h2_highlight}</span>
            {t.cta_h2_post ? ` ${t.cta_h2_post}` : ""}
          </h2>
          <p className="font-body text-text-secondary text-[1.02rem] max-w-[580px] mx-auto mb-9 leading-[1.75]">{t.cta_sub}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href="https://api.whatsapp.com/send?phone=447853878323&text=Hi%20MuteTaxes!%20I%20run%20an%20online%20business%20and%20I%27m%20currently%20paying%20a%20lot%20in%20taxes.%20I%27m%20interested%20in%20reducing%20my%20taxes.%20Can%20you%20help%20me%20find%20out%20how%20much%20I%20could%20save%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-body font-bold border-2 border-[#25D366] text-[#25D366] bg-[#25D366]/10 hover:bg-[#25D366]/20 px-7 py-4 rounded-lg text-base transition-all hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              {t.whatsapp_cta}
            </a>
            <button
              onClick={() => setCalendlyOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-body font-bold bg-accent text-bg-primary px-7 py-4 rounded-lg text-base transition-all hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(200,255,62,0.2)] cursor-pointer"
            >
              {t.book_cta}
            </button>
          </div>
          <p className="mt-3.5 font-body text-xs text-text-muted">{t.cta_micro}</p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="bg-bg-secondary py-24 px-6">
        <div className="max-w-[800px] mx-auto">
          <h2 className="font-display font-semibold text-text-primary tracking-tight text-center mb-10 text-[clamp(1.6rem,3vw,2.2rem)]">
            {t.faq_h2}
          </h2>
          <div className="max-w-[760px] mx-auto">
            {t.faqs.map((faq, i) => (
              <div key={i} className="border-b border-border first:border-border">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-6 text-left"
                >
                  <span className="font-body font-bold text-text-primary text-[1.02rem]">{faq.q}</span>
                  <span className="shrink-0 text-accent text-[1.4rem] leading-none font-light transition-transform duration-200" style={{ transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
                </button>
                {openFaq === i && (
                  <p className="font-body text-text-secondary text-[0.95rem] leading-[1.75] pb-6">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer className="bg-bg-primary border-t flex flex-col border-border py-10 px-6 text-center items-center justify-center">
        <div className="font-display font-bold text-text-primary text-[1.3rem] mb-3.5">
         <img src="/logo.svg" alt="MuteTaxes" className="h-8 w-auto" />
        </div>
        <p className="font-body text-text-muted text-[0.8rem] max-w-[600px] mx-auto leading-[1.65]">
          {t.footer_text}
        </p>
        <Link href="/privacy-policy" className="font-body text-text-muted text-[0.75rem] mt-4 hover:text-accent transition-colors underline underline-offset-2">
          Privacy Policy
        </Link>
      </footer>

      {/* ── FLOATING WHATSAPP ─────────────────────────────────────────── */}
      <a
        href="https://api.whatsapp.com/send?phone=447853878323&text=Hi%20MuteTaxes!%20I%20run%20an%20online%20business%20and%20I%27m%20currently%20paying%20a%20lot%20in%20taxes.%20I%27m%20interested%20in%20reducing%20my%20taxes.%20Can%20you%20help%20me%20find%20out%20how%20much%20I%20could%20save%3F"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-[90] group"
      >
        <span className="absolute inset-0 -z-10 rounded-full bg-[#25D366]/40 blur-md animate-[waBlink_1.6s_ease-in-out_infinite]" />
        <span className="absolute inset-0 -z-20 rounded-full bg-[#25D366]/25 animate-ping" />
        <span className="relative flex items-center justify-center w-[72px] h-[72px] rounded-full animate-[waBump_4.5s_ease-in-out_infinite]">
          <img src="/whatsapp.png" alt="WhatsApp" className="w-14 h-14 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)]" />
        </span>
      </a>

      {/* ── CALENDLY MODAL ─────────────────────────────────────────────── */}
      {calendlyOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setCalendlyOpen(false)}
        >
          <div
            className="relative w-full max-w-[1200px] h-[90vh] max-h-[800px] bg-bg-card border border-border rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setCalendlyOpen(false)}
              className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-bg-secondary border border-border text-text-muted hover:text-text-primary hover:border-accent/40 transition-colors cursor-pointer"
              aria-label="Close"
            >
              ✕
            </button>
            <iframe
              src="https://calendly.com/d/cxy2-dy2-tqk/mutetaxes-consultation-call"
              className="w-full h-full border-0"
              title="Book a call"
            />
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes waBlink {
          0%, 100% { opacity: 0.35; transform: scale(0.95); }
          50% { opacity: 1; transform: scale(1.08); }
        }

        @keyframes waBump {
          0%, 72%, 100% { transform: translateY(0) scale(1); }
          76% { transform: translateY(-5px) scale(1.04); }
          80% { transform: translateY(0) scale(1); }
          84% { transform: translateY(-3px) scale(1.02); }
          88% { transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
}
