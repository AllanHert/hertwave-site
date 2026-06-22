"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

const CONSENT_KEY = "hertwave-cookie-consent";

interface CookieConsentProps {
  dict: Dictionary;
  locale: Locale;
}

const updateConsent = (granted: boolean) => {
  if (typeof window === "undefined") return;
  window.gtag?.("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
    ad_storage: granted ? "granted" : "denied",
    ad_user_data: granted ? "granted" : "denied",
    ad_personalization: granted ? "granted" : "denied",
  });
  if (granted) {
    window.dataLayer?.push({ event: "consent_granted" });
  }
};

export const CookieConsent = ({ dict, locale }: CookieConsentProps) => {
  const [showBanner, setShowBanner] = useState(false);
  const t = dict.cookieConsent;

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setShowBanner(true), 1500);
      return () => clearTimeout(timer);
    }
    updateConsent(consent === "granted");
  }, []);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, "granted");
    updateConsent(true);
    setShowBanner(false);
  };

  const handleDecline = () => {
    localStorage.setItem(CONSENT_KEY, "denied");
    updateConsent(false);
    setShowBanner(false);
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg rounded-2xl border border-border bg-background p-6 shadow-2xl md:left-auto md:right-6 md:mx-0"
          role="dialog"
          aria-label="Cookie consent"
        >
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t.message}{" "}
            <Link
              href={`/${locale}/privacidade`}
              className="font-medium text-brand-ink underline"
            >
              {t.privacyLink}
            </Link>
            .
          </p>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={handleAccept}
              className="rounded-full bg-brand-primary px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-primary/90"
            >
              {t.accept}
            </button>
            <button
              type="button"
              onClick={handleDecline}
              className="rounded-full border border-border bg-background px-5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted"
            >
              {t.decline}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
