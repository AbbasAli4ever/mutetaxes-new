"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) setVisible(true);
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie_consent", "accepted");
    setVisible(false);
  };

  const handleRefuse = () => {
    localStorage.setItem("cookie_consent", "refused");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[200] bg-bg-card border-t border-border shadow-2xl">
      <div className="max-w-[1100px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
        <div className="flex-1">
          <p className="font-body font-bold text-text-primary text-[0.9rem] mb-1">Cookies</p>
          <p className="font-body text-text-secondary text-[0.82rem] leading-[1.6]">
            This site uses cookies to offer you a better browsing experience.{" "}
            <Link href="/privacy-policy" className="text-accent underline underline-offset-2 hover:opacity-80 transition-opacity">
              Find out more
            </Link>{" "}
            on how we use cookies and how you can change your settings.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleAccept}
            className="font-body font-bold text-sm bg-accent text-bg-primary px-5 py-2.5 rounded-md transition-all hover:opacity-90 whitespace-nowrap cursor-pointer"
          >
            I accept cookies.
          </button>
          <button
            onClick={handleRefuse}
            className="font-body font-medium text-sm border border-border text-text-muted px-5 py-2.5 rounded-md transition-all hover:border-accent/40 hover:text-text-primary whitespace-nowrap cursor-pointer"
          >
            I refuse cookies
          </button>
        </div>
      </div>
    </div>
  );
}
