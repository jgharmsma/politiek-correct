import Link from "next/link";
import type { SubthemaPublicatie } from "@/lib/data/publicatie";
import { Blok, DUIDING, Kaart, Label, LeesRuimte, plus, Tekst } from "./onderdelen";

// Overzicht van een thema buiten Wonen (v1.17): per onderdeel de verbeterruimte en de vraag, met een link naar de
// subthemapagina. Geen themagetal: de onderdelen meten elk iets anders (methodiek 1.13).
export function ThemaOverzicht({ thema, naam, subthemas }: { thema: string; naam: string; subthemas: SubthemaPublicatie[] }) {
  return (
    <div className="pagina min-h-full py-12 space-y-12" style={{ background: "var(--background)" }}>
      <header className="space-y-4">
        <p className="text-sm font-semibold" style={{ color: "var(--subtle)" }}>
          Thema
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--foreground)" }}>
          {naam}
        </h1>
        <Tekst>
          Per onderdeel zocht de AI het beste pakket maatregelen dat het vond, en vergeleek dat met het huidige beleid. De
          verbeterruimte zegt hoeveel beter het kan volgens die vergelijking. Het is geen cijfer van 100: hoger betekent meer te
          verbeteren. Er kan beter beleid bestaan dan wat de AI vond.
        </Tekst>
      </header>

      <Blok titel="Hoeveel beter kan het, per onderdeel">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {subthemas.map((s) => (
            <Kaart key={s.subthema} className="flex h-full flex-col gap-3">
              <div className="flex flex-wrap gap-1.5">
                <Label>{s.duiding ? DUIDING[s.duiding] : "nog niet bepaald"}</Label>
                {s.verschilAantoonbaar ? null : <Label>Niet aantoonbaar</Label>}
                {s.robuust === false ? <Label>Niet robuust</Label> : null}
              </div>
              <h2 className="text-lg font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                {s.publiek?.naam ?? s.naam}
              </h2>
              <p className="text-3xl font-bold tabular-nums" style={{ color: "var(--foreground)" }}>
                {plus(s.achterstand.p50)} <span className="text-base font-normal">punten verbeterruimte</span>
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {s.publiek?.vraag}
              </p>
              <div className="mt-auto pt-2">
                <Link href={`/thema/${thema}/${s.subthema}`} className="text-sm font-semibold text-link">
                  Bekijk dit onderdeel →
                </Link>
              </div>
            </Kaart>
          ))}
        </div>
      </Blok>

      <Blok titel="Hoe lees je dit">
        <LeesRuimte thema />
      </Blok>
    </div>
  );
}
