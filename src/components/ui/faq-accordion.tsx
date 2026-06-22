"use client";

import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementRef,
} from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const FaqAccordion = AccordionPrimitive.Root;

const FaqAccordionItem = forwardRef<
  ElementRef<typeof AccordionPrimitive.Item>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={cn("", className)} {...props} />
));
FaqAccordionItem.displayName = "FaqAccordionItem";

const FaqAccordionTrigger = forwardRef<
  ElementRef<typeof AccordionPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "group flex flex-1 items-center justify-between gap-4 rounded-2xl bg-background p-4 text-left transition-all",
        "hover:bg-brand-primary/5 hover:shadow-md",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
        "data-[state=open]:shadow-md",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-4">
        <HelpCircle className="size-5 text-brand-primary" aria-hidden />
        <span className="text-lg font-medium tracking-wide text-foreground">
          {children}
        </span>
      </div>
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 transition-transform group-hover:scale-105 group-data-[state=open]:rotate-180">
        <ChevronDown className="size-4 text-brand-primary" aria-hidden />
      </div>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
FaqAccordionTrigger.displayName = "FaqAccordionTrigger";

const FaqAccordionContent = forwardRef<
  ElementRef<typeof AccordionPrimitive.Content>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className={cn(
      "overflow-hidden pb-2 text-foreground",
      "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
      className,
    )}
    {...props}
  >
    <div className="ml-14 mt-4">
      <div className="flex items-start gap-4 rounded-2xl bg-background p-4 shadow-md transition-all">
        <span className="flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">
          {children}
        </span>
        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 transition-transform hover:scale-105">
          <MessageCircle className="size-5 text-brand-primary" aria-hidden />
        </div>
      </div>
    </div>
  </AccordionPrimitive.Content>
));
FaqAccordionContent.displayName = "FaqAccordionContent";

export {
  FaqAccordion,
  FaqAccordionContent,
  FaqAccordionItem,
  FaqAccordionTrigger,
};
