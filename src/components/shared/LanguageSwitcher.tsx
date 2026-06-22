"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";
import type { Locale } from "@/i18n/config";
import { analytics } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  locale: Locale;
  isTransparent?: boolean;
}

export const LanguageSwitcher = ({
  locale,
  isTransparent = false,
}: LanguageSwitcherProps) => {
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = useCallback(
    (newLocale: Locale) => {
      if (newLocale === locale) return;
      const pathWithoutLocale = pathname.replace(`/${locale}`, "") || "/";
      document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=31536000;SameSite=Lax`;
      analytics.languageSwitch(locale, newLocale);
      router.push(`/${newLocale}${pathWithoutLocale}`);
    },
    [locale, pathname, router],
  );

  return (
    <div
      className={cn(
        "flex items-center gap-0.5 rounded-full border px-1 py-0.5 text-xs font-medium",
        isTransparent
          ? "border-white/20 text-white/70"
          : "border-border text-muted-foreground",
      )}
    >
      <button
        type="button"
        onClick={() => switchLocale("pt")}
        className={cn(
          "rounded-full px-2 py-0.5 transition-colors",
          locale === "pt"
            ? isTransparent
              ? "bg-white/20 text-white"
              : "bg-foreground text-background"
            : isTransparent
              ? "hover:text-white"
              : "hover:text-foreground",
        )}
        aria-label="Português"
        aria-pressed={locale === "pt"}
      >
        PT
      </button>
      <button
        type="button"
        onClick={() => switchLocale("en")}
        className={cn(
          "rounded-full px-2 py-0.5 transition-colors",
          locale === "en"
            ? isTransparent
              ? "bg-white/20 text-white"
              : "bg-foreground text-background"
            : isTransparent
              ? "hover:text-white"
              : "hover:text-foreground",
        )}
        aria-label="English"
        aria-pressed={locale === "en"}
      >
        EN
      </button>
    </div>
  );
};
