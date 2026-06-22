type EventParams = Record<string, string | number | boolean>;

export const trackEvent = (eventName: string, params?: EventParams) => {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({
    event: eventName,
    ...params,
  });
};

export const analytics = {
  contactFormSubmit: (service?: string) => {
    trackEvent("contact_form_submit", {
      form_type: "contact",
      service_interest: service ?? "geral",
    });
  },

  pricingCTAClick: (plan: string) => {
    trackEvent("pricing_cta_click", { plan_name: plan });
  },

  phoneClick: () => {
    trackEvent("phone_click", { method: "whatsapp" });
  },

  sectionView: (sectionName: string) => {
    trackEvent("section_view", { section: sectionName });
  },

  languageSwitch: (from: string, to: string) => {
    trackEvent("language_switch", {
      from_language: from,
      to_language: to,
    });
  },
};
