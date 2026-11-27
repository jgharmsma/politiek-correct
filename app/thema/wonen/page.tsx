import type { Metadata } from "next";
import { getWonenAlle, getWonenSubthemas } from "@/lib/data/publicatie";
import { ThemaPagina } from "../ThemaPagina";
import { THEMA_TITEL } from "@/lib/seo";

// Themapagina Wonen (methodiek H10, laag 1), op het gedeelde template.

const BESCHRIJVING = "Kan het woonbeleid beter? Vijf onderdelen, door AI onderzocht en doorgerekend, met wie erop vooruit en achteruit gaat.";

export const metadata: Metadata = {
  title: THEMA_TITEL.wonen,
  description: BESCHRIJVING,
  alternates: { canonical: "/thema/wonen" },
  openGraph: { title: THEMA_TITEL.wonen, description: BESCHRIJVING, url: "/thema/wonen" },
};

export default function WonenPagina() {
  return (
    <ThemaPagina
      thema="wonen"
      naam="Wonen"
      intro="Huur, nieuwbouw, kopen, verduurzamen en dakloosheid. Per onderdeel zocht de AI uit hoe het nu gaat, wat het kabinet doet en welke combinatie van maatregelen het meeste oplevert."
      subthemas={getWonenSubthemas()}
      nogNiet={getWonenAlle()
        .filter((s) => !s.publiek)
        .map((s) => s.naam)}
      extraUitleg="Grond en ruimte is geen apart onderdeel: het tekort en de bouwtijd die daarbij horen, zijn dezelfde cijfers als bij woningbouw. Grondbeleid zit daar als maatregel in."
    />
  );
}
