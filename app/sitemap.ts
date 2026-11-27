import type { MetadataRoute } from "next";
import { getWonenSubthemas } from "@/lib/data/publicatie";
import { SITE_URL } from "@/lib/site";

const STATISCHE_PADEN = ["", "/methodiek", "/argumenten", "/werkwijze", "/ideeen", "/over", "/contact"] as const;


export default function sitemap(): MetadataRoute.Sitemap {
  const nu = new Date();

  const statisch: MetadataRoute.Sitemap = STATISCHE_PADEN.map((pad) => ({
    url: `${SITE_URL}${pad}`,
    lastModified: nu,
    changeFrequency: pad === "" || pad === "/methodiek" ? "weekly" : "monthly",
    priority: pad === "" ? 1 : pad === "/methodiek" || pad === "/werkwijze" ? 0.8 : 0.6,
  }));

  const themas: MetadataRoute.Sitemap = ["/thema/wonen", ...getWonenSubthemas().map((s) => `/thema/wonen/${s.subthema}`)].map(
    (pad) => ({
      url: `${SITE_URL}${pad}`,
      lastModified: nu,
      changeFrequency: "monthly" as const,
      priority: pad === "/thema/wonen" ? 0.8 : 0.6,
    }),
  );

  return [...statisch, ...themas];
}
