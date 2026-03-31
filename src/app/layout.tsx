import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Script from "next/script";
import CookieBanner from "@/components/CookieBanner";
import "../../styles/globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "block",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "block",
});

export const metadata: Metadata = {
  title: "Hong Kong Company Formation & Tax Services | MuteTaxes",
  description:
    "Get professional Hong Kong company formation, tax planning, bookkeeping, and compliance support for global entrepreneurs and e‑commerce businesses.",
  icons: { icon: "/fevicon.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <head>
        {/* Google Tag Manager Script */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-PBMMN6GB');`,
          }}
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PBMMN6GB"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        {children}
        <CookieBanner />

        {/* WhatsApp Tracker */}
        <Script
          id="whatsapp-tracker"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `document.addEventListener('click', function(e) {
  var link = e.target.closest('a');
  var waUrlPart = "https://api.whatsapp.com/send";
  if (link && link.href && link.href.includes(waUrlPart)) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      'event': 'whatsapp_lead_click',
      'wa_url': link.href
    });
  }
});`,
          }}
        />
      </body>
    </html>
  );
}