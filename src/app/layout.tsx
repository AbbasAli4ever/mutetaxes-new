import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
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
  title: "MuteTaxes – Legally Keep More of What Your Business Earns",
  description:
    "Restructure through Hong Kong and slash your tax bill from 25–40% to nearly zero. Done-for-you setup in under 3 weeks.",
  icons: { icon: "/fevicon.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
