import type { MetadataRoute } from "next";
import { i18n } from "@/i18n/config";

const BASE_URL = "https://hertwave.com";
const ROUTES = ["", "/sobre", "/servicos", "/contato"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of i18n.locales) {
    for (const route of ROUTES) {
      entries.push({
        url: `${BASE_URL}/${locale}${route}`,
        lastModified: now,
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            i18n.locales.map((l) => [l, `${BASE_URL}/${l}${route}`]),
          ),
        },
      });
    }
  }

  return entries;
}
