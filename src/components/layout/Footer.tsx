import type { ComponentType, SVGProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import {
  PHONE_DISPLAY,
  TEL_URL,
  WHATSAPP_URL,
} from "@/content/contact";
import { getNavLinks } from "@/content/navigation";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/shared/SocialIcons";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

interface SocialLink {
  label: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: "GitHub", href: "https://github.com/hertwave", Icon: GithubIcon },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/hertwave",
    Icon: LinkedinIcon,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/hertwave",
    Icon: InstagramIcon,
  },
];

const SERVICE_ANCHORS = [
  "#web-design",
  "#desenvolvimento",
  "#branding",
  "#estrategia",
] as const;

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export const Footer = ({ locale, dict }: FooterProps) => {
  const year = new Date().getFullYear();
  const navLinks = getNavLinks(locale, dict);
  const homePath = `/${locale}`;

  return (
    <footer className="mt-auto bg-[#0a0a0a] text-white/70">
      <Container as="div" className="py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
          <div>
            <Link
              href={homePath}
              className="inline-block transition-opacity hover:opacity-80"
              aria-label="Hertwave"
            >
              <Image
                src="/logo-light.png"
                alt="Hertwave"
                width={140}
                height={35}
                className="h-7 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/50">
              {dict.footer.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {dict.footer.navHeading}
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {navLinks
                .filter((link) => link.href !== homePath)
                .map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {dict.footer.servicesHeading}
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {dict.footer.serviceLinks.map((label, i) => (
                <li key={label}>
                  <Link
                    href={`/${locale}/servicos${SERVICE_ANCHORS[i]}`}
                    className="text-sm text-white/50 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {dict.footer.contactHeading}
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/50">
              <li>
                <a
                  href={`mailto:${dict.contact.form.email}`}
                  className="transition-colors hover:text-white"
                >
                  {dict.contact.form.email}
                </a>
              </li>
              <li>
                <a
                  href={TEL_URL}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  aria-label={`${dict.contact.form.phoneCta} ${PHONE_DISPLAY}`}
                >
                  <Phone className="size-3.5" aria-hidden />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400/80 transition-colors hover:text-emerald-300"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="size-3.5" aria-hidden />
                  WhatsApp
                </a>
              </li>
              <li>{dict.footer.location}</li>
            </ul>
            <div className="mt-5 flex gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-primary"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {year} {dict.footer.copyright}</p>
          <div className="flex gap-6">
            <Link
              href={`/${locale}/privacidade`}
              className="transition-colors hover:text-white"
            >
              {dict.footer.privacy}
            </Link>
            <Link
              href={`/${locale}/termos`}
              className="transition-colors hover:text-white"
            >
              {dict.footer.terms}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};
