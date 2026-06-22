"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Container } from "@/components/layout/Container";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { getNavLinks } from "@/content/navigation";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export const Header = ({ locale, dict }: HeaderProps) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const homePath = `/${locale}`;
  const isHome = pathname === homePath;
  const isTransparent = isHome && !scrolled;
  const navLinks = getNavLinks(locale, dict);

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () =>
      setScrolled(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const isActive = (href: string) =>
    href === homePath ? pathname === homePath : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "top-0 z-40 w-full transition-colors",
        isHome ? "fixed" : "sticky",
        isTransparent
          ? "bg-transparent"
          : "border-b border-border bg-background/80 backdrop-blur-xl",
      )}
    >
      <Container as="div" className="flex h-20 items-center justify-between">
        <Link
          href={homePath}
          className="relative block transition-opacity hover:opacity-80"
          aria-label="Hertwave"
        >
          <Image
            src="/logo.png"
            alt="Hertwave"
            width={160}
            height={40}
            priority
            className={cn(
              "h-8 w-auto transition-opacity duration-300 md:h-9",
              isTransparent ? "opacity-0" : "opacity-100",
            )}
          />
          <Image
            src="/logo-light.png"
            alt=""
            width={160}
            height={40}
            priority
            aria-hidden
            className={cn(
              "absolute inset-0 h-8 w-auto transition-opacity duration-300 md:h-9",
              isTransparent ? "opacity-100" : "opacity-0",
            )}
          />
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Principal"
        >
          {navLinks
            .filter((link) => link.href !== homePath)
            .map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    isTransparent
                      ? active
                        ? "text-white"
                        : "text-white/60 hover:text-white"
                      : active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher locale={locale} isTransparent={isTransparent} />
          <Button render={<Link href={`/${locale}/contato`} />}>
            {dict.nav.startProject}
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "md:hidden",
                  isTransparent &&
                    "text-white hover:bg-white/10 hover:text-white",
                )}
                aria-label={dict.nav.openMenu}
              />
            }
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-80 p-6">
            <SheetHeader className="p-0">
              <SheetTitle>
                <Image
                  src="/logo.png"
                  alt="Hertwave"
                  width={140}
                  height={35}
                  className="h-7 w-auto"
                />
              </SheetTitle>
            </SheetHeader>
            <div className="mt-6 flex justify-end">
              <LanguageSwitcher locale={locale} />
            </div>
            <nav className="mt-6 flex flex-col gap-1" aria-label="Menu mobile">
              {navLinks.map((link) => (
                <SheetClose
                  key={link.href}
                  render={
                    <Link
                      href={link.href}
                      className={cn(
                        "rounded-md px-3 py-2 text-base font-medium transition-colors hover:bg-muted",
                        isActive(link.href)
                          ? "text-foreground"
                          : "text-muted-foreground",
                      )}
                    >
                      {link.label}
                    </Link>
                  }
                />
              ))}
            </nav>
            <div className="mt-8">
              <SheetClose
                render={
                  <Link
                    href={`/${locale}/contato`}
                    className="inline-flex h-9 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    {dict.nav.talkToUs}
                  </Link>
                }
              />
            </div>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  );
};
