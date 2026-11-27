import type { MetadataRoute } from "next";
import { getSubthemas, getThemasMetSubthemas, getWonenSubthemas } from "@/lib/data/publicatie";
import { SITE_URL } from "@/lib/site";

// Alle publieke pagina's: vaste pagina's, elk thema met gepubliceerde onderdelen, en elk onderdeel. Bij een onderdeel is
// lastModified de peildatum van de berekening.
const STATISCHE_PADEN = ["", "/methodiek", "/werkwijze", "/begrippen", "/ideeen", "/argumenten", "/over"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const nu = new Date();
  const statisch: MetadataRoute.Sitemap = STATISCHE_PADEN.map((pad) => ({
    url: `${SITE_URL}${pad}`,
    lastModified: nu,
    changeFrequency: pad === "" || pad === "/ideeen" ? "weekly" : "monthly",
    priority: pad === "" ? 1 : pad === "/methodiek" || pad === "/werkwijze" ? 0.7 : 0.5,
  }));
  const themas = ["wonen", ...getThemasMetSubthemas()].flatMap((slug) => {
    const subs = slug === "wonen" ? getWonenSubthemas() : getSubthemas(slug);
    const laatste = subs.map((s) => new Date(s.peildatum)).sort((a, b) => b.getTime() - a.getTime())[0] ?? nu;
    return [
      { url: `${SITE_URL}/thema/${slug}`, lastModified: laatste, changeFrequency: "monthly" as const, priority: 0.9 },
      ...subs.map((s) => ({
        url: `${SITE_URL}/thema/${slug}/${s.subthema}`,
        lastModified: new Date(s.peildatum),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ];
  });
  return [...statisch, ...themas];
}
