"use client";

import { useCallback, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import {
  PHONE_DISPLAY,
  TEL_URL,
  WHATSAPP_URL,
} from "@/content/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { analytics } from "@/lib/analytics";
import type { Dictionary } from "@/i18n/dictionaries/pt";

interface FormData {
  name: string;
  email: string;
  message: string;
  website: string; // honeypot - real humans leave empty
}

type FormStatus = "idle" | "submitting" | "success" | "error";

const INITIAL_FORM: FormData = {
  name: "",
  email: "",
  message: "",
  website: "",
};

interface LabelProps {
  htmlFor: string;
  children: React.ReactNode;
}

const Label = ({ htmlFor, children }: LabelProps) => (
  <label
    htmlFor={htmlFor}
    className="mb-2 block text-sm font-medium text-foreground"
  >
    {children}
  </label>
);

interface ContactChannelProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action: React.ReactNode;
}

const ContactChannel = ({
  icon,
  title,
  description,
  action,
}: ContactChannelProps) => (
  <div className="flex items-start gap-4">
    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10">
      {icon}
    </div>
    <div>
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
      {action}
    </div>
  </div>
);

interface SuccessStateProps {
  title: string;
  body: string;
}

const SuccessState = ({ title, body }: SuccessStateProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    className="flex flex-col items-center justify-center py-16 text-center"
  >
    <div className="flex size-16 items-center justify-center rounded-full bg-brand-primary/10">
      <CheckCircle2 className="size-8 text-brand-primary" />
    </div>
    <h3 className="mt-6 font-heading text-2xl font-bold tracking-tight text-foreground">
      {title}
    </h3>
    <p className="mt-3 max-w-sm text-base leading-relaxed text-muted-foreground">
      {body}
    </p>
  </motion.div>
);

interface ContactFormSectionProps {
  dict: Dictionary;
}

export const ContactFormSection = ({ dict }: ContactFormSectionProps) => {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const t = dict.contact.form;

  const updateField = useCallback(
    (field: keyof FormData) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
      },
    [],
  );

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      setStatus("submitting");
      setErrorMessage("");

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
            website: form.website,
          }),
        });

        const data = (await response.json()) as {
          success?: boolean;
          error?: string;
        };

        if (!response.ok) {
          throw new Error(data.error ?? "Erro ao enviar mensagem.");
        }

        // Honeypot: bot preencheu - backend devolveu 200 mas não reportar analytics
        if (!form.website) {
          analytics.contactFormSubmit();
        }
        setStatus("success");
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Erro ao enviar. Tente novamente.",
        );
        setStatus("error");
      }
    },
    [form.name, form.email, form.message, form.website],
  );

  return (
    <section className="py-12 md:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-10"
            >
              <div>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                  {t.sideHeading}
                  <br />
                  <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
                    {t.sideHighlight}
                  </span>
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  {t.sideBody}
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <ContactChannel
                  icon={
                    <MessageCircle className="size-5 text-brand-primary" />
                  }
                  title={t.whatsappTitle}
                  description={t.whatsappDescription}
                  action={
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-secondary"
                    >
                      {t.whatsappCta}
                      <Send className="size-3.5" aria-hidden />
                    </a>
                  }
                />

                <ContactChannel
                  icon={<Phone className="size-5 text-brand-primary" />}
                  title={t.phoneTitle}
                  description={t.phoneDescription}
                  action={
                    <a
                      href={TEL_URL}
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-secondary"
                    >
                      {t.phoneCta} · {PHONE_DISPLAY}
                    </a>
                  }
                />

                <ContactChannel
                  icon={<Mail className="size-5 text-brand-primary" />}
                  title={t.emailTitle}
                  description={t.emailDescription}
                  action={
                    <a
                      href={`mailto:${t.email}`}
                      className="mt-2 inline-flex text-sm font-semibold text-brand-primary transition-colors hover:text-brand-secondary"
                    >
                      {t.email}
                    </a>
                  }
                />

                <ContactChannel
                  icon={<MapPin className="size-5 text-brand-primary" />}
                  title={t.locationTitle}
                  description={t.locationDescription}
                  action={null}
                />
              </div>

              <div className="inline-flex items-center gap-2 self-start rounded-full bg-brand-primary/5 px-4 py-2">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-primary opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-brand-primary" />
                </span>
                <span className="text-xs font-medium text-brand-primary">
                  {t.badge}
                </span>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8 lg:p-10"
            >
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <SuccessState
                    key="success"
                    title={t.successTitle}
                    body={t.successBody}
                  />
                ) : (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-6"
                  >
                    {/* Honeypot - invisível pra humanos, bots preenchem */}
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={form.website}
                      onChange={updateField("website")}
                      className="absolute -left-[9999px] opacity-0"
                    />

                    <div>
                      <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
                        {t.cardTitle}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {t.cardSubtitle}
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="name">{t.nameLabel}</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder={t.namePlaceholder}
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={updateField("name")}
                        className="h-12 rounded-xl border-border bg-background px-4 text-base shadow-none transition-shadow focus-visible:shadow-md"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">{t.emailLabel}</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder={t.emailPlaceholder}
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={updateField("email")}
                        className="h-12 rounded-xl border-border bg-background px-4 text-base shadow-none transition-shadow focus-visible:shadow-md"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">{t.messageLabel}</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder={t.messagePlaceholder}
                        required
                        rows={4}
                        value={form.message}
                        onChange={updateField("message")}
                        className="min-h-[120px] rounded-xl border-border bg-background px-4 py-3 text-base shadow-none transition-shadow focus-visible:shadow-md"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={status === "submitting"}
                      className="h-12 w-full gap-2 rounded-xl text-base font-semibold"
                    >
                      {status === "submitting" ? (
                        <>
                          <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          {t.submitting}
                        </>
                      ) : (
                        <>
                          {t.submitButton}
                          <Send className="size-4" aria-hidden />
                        </>
                      )}
                    </Button>

                    {status === "error" && errorMessage ? (
                      <p
                        role="alert"
                        className="text-center text-xs font-medium text-destructive"
                      >
                        {errorMessage}
                      </p>
                    ) : null}

                    <p className="text-center text-xs text-muted-foreground">
                      {t.privacy}
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
};
