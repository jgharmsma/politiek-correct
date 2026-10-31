import type { MetadataRoute } from "next";
import { getThema } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

const STATISCHE_PADEN = ["", "/methodiek", "/werkwijze", "/over", "/contact"] as const;

/** Archief-/proefthema's die nu een publieke URL hebben. */
const THEMA_SLUGS = ["woningbeleid"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const nu = new Date();

  const statisch: MetadataRoute.Sitemap = STATISCHE_PADEN.map((pad) => ({
    url: `${SITE_URL}${pad}`,
    lastModified: nu,
    changeFrequency: pad === "" || pad === "/methodiek" ? "weekly" : "monthly",
    priority: pad === "" ? 1 : pad === "/methodiek" || pad === "/werkwijze" ? 0.8 : 0.6,
  }));

  const themas: MetadataRoute.Sitemap = THEMA_SLUGS.filter((slug) => getThema(slug)).map(
    (slug) => ({
      url: `${SITE_URL}/thema/${slug}`,
      lastModified: nu,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }),
  );

  return [...statisch, ...themas];
}
