"use client";

import { motion } from "framer-motion";
import {
  FaqAccordion,
  FaqAccordionContent,
  FaqAccordionItem,
  FaqAccordionTrigger,
} from "@/components/ui/faq-accordion";
import { Container } from "@/components/layout/Container";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Grain } from "@/components/shared/Grain";
import type { Dictionary } from "@/i18n/dictionaries/pt";

interface FAQSectionProps {
  dict: Dictionary;
}

export const FAQSection = ({ dict }: FAQSectionProps) => {
  return (
    <section className="relative overflow-hidden border-t border-border bg-card py-24 md:py-32">
      <Grain className="opacity-[0.04] mix-blend-multiply" />
      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="mx-auto flex max-w-xl flex-col items-center"
        >
          <SectionLabel index={4}>{dict.faq.badge}</SectionLabel>

          <h2 className="mt-6 text-center font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            {dict.faq.heading}
          </h2>
          <p className="mt-4 text-center text-lg text-muted-foreground">
            {dict.faq.subheading}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-3xl"
        >
          <FaqAccordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="space-y-4"
          >
            {dict.faq.items.map((faq, index) => (
              <FaqAccordionItem key={index} value={`item-${index}`}>
                <FaqAccordionTrigger>{faq.question}</FaqAccordionTrigger>
                <FaqAccordionContent>{faq.answer}</FaqAccordionContent>
              </FaqAccordionItem>
            ))}
          </FaqAccordion>
        </motion.div>
      </Container>
    </section>
  );
};
