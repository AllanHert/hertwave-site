import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

export interface NavLink {
  label: string;
  href: string;
}

export const getNavLinks = (
  locale: Locale,
  dict: Dictionary,
): readonly NavLink[] => [
  { label: dict.nav.home, href: `/${locale}` },
  { label: dict.nav.portfolio, href: `/${locale}#portfolio` },
  { label: dict.nav.services, href: `/${locale}/servicos` },
  { label: dict.nav.about, href: `/${locale}/sobre` },
  { label: dict.nav.contact, href: `/${locale}/contato` },
];
