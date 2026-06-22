import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
import { Container } from "@/components/layout/Container";
import { Grain } from "@/components/shared/Grain";
import { WhatsappIcon } from "@/components/shared/SocialIcons";
import { EMAIL, EMAIL_URL, WHATSAPP_URL } from "@/content/contact";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

interface CTASectionProps {
  dict: Dictionary;
  locale: Locale;
}

export const CTASection = ({ dict, locale }: CTASectionProps) => {
  const words = dict.cta.words.map((text) => ({ text }));

  return (
    <section className="relative overflow-hidden bg-background py-24 md:py-32">
      <Grain className="opacity-[0.04] mix-blend-multiply" />
      <Container className="relative">
        <div className="flex flex-col items-center text-center">
          <p className="max-w-xl text-lg text-muted-foreground md:text-xl">
            {dict.cta.lead}
          </p>

          {/* título digitando (typewriter), visível por padrão / robusto */}
          <TypewriterEffectSmooth words={words} className="mt-5" />

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
            {/* WhatsApp = contato principal */}
            <Button
              size="lg"
              className="h-14 gap-2.5 px-8 text-base"
              render={
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <WhatsappIcon className="size-5" aria-hidden />
              {dict.cta.whatsapp}
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-14 gap-2 px-8 text-base"
              render={<Link href={`/${locale}/contato`} />}
            >
              {dict.cta.button}
              <ArrowRight className="size-5" aria-hidden />
            </Button>
          </div>

          {/* e-mail secundário, pequeno */}
          <a
            href={EMAIL_URL}
            className="mt-7 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground underline-offset-4 transition-colors hover:text-brand-ink hover:underline"
          >
            {EMAIL}
          </a>
        </div>
      </Container>
    </section>
  );
};
