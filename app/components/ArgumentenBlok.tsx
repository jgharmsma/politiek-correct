import type { PubliekDossier } from "@/lib/argumenten/publiek";

const TELLEN: { sleutel: keyof PubliekDossier["telling"]; label: string }[] = [
  { sleutel: "inzendingen", label: "Inzendingen" },
  { sleutel: "uniekeArgumenten", label: "Unieke argumenten" },
  { sleutel: "opnieuwGecontroleerd", label: "Bestaande argumenten opnieuw gecontroleerd" },
  { sleutel: "nieuweHypotheses", label: "Nieuw onderzochte hypotheses" },
  { sleutel: "onderbouwdeInzichten", label: "Onderbouwde nieuwe inzichten" },
  { sleutel: "beleidsaanpassingen", label: "Beleidsaanpassingen" },
  { sleutel: "onvoldoendeBewijs", label: "Onvoldoende bewijs" },
];

const SOORT: Record<string, string> = {
  "onbewezen-hypothese": "Onbewezen hypothese",
  "aangetoond-feit": "Aangetoond feitelijk effect",
  "kwantitatief-geschat": "Kwantitatief geschat effect",
  "nieuw-alternatief": "Nieuw beleidsalternatief",
  "politieke-voorkeur": "Politieke of morele voorkeur",
};

/** Betekenis van elke status, voor de legenda en de badge. */
export const STATUS_UITLEG: { label: string; uitleg: string }[] = [
  { label: "Geselecteerd voor onderzoek", uitleg: "Het argument is toetsbaar en wordt onderzocht. Tot er bewijs is, verandert het niets." },
  { label: "Verwerkt", uitleg: "Het onderzoek is klaar en de uitkomst is meegenomen in de analyse." },
  { label: "Afgewezen", uitleg: "Het argument is niet met cijfers te toetsen, of valt buiten de onderwerpen van de site." },
  { label: "Onzeker", uitleg: "Onderzocht, maar er is onvoldoende bewijs om iets aan de berekening te veranderen." },
];

function StatusBadge({ status }: { status: string }) {
  const kleur = status === "Verwerkt" ? "var(--ok)" : status === "Afgewezen" ? "var(--subtle)" : "var(--link)";
  return (
    <span className="inline-flex text-xs font-semibold px-2 py-0.5 rounded-full" style={{ color: kleur, border: `1px solid ${kleur}` }}>
      {status}
    </span>
  );
}

export function Legenda() {
  return (
    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {STATUS_UITLEG.map((s) => (
        <div key={s.label} className="rounded-xl p-4" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
          <dt>
            <StatusBadge status={s.label} />
          </dt>
          <dd className="mt-1 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            {s.uitleg}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ArgumentenBlok({ dossier }: { dossier: PubliekDossier }) {
  const t = dossier.telling;
  return (
    <section id={dossier.id} className="space-y-4 scroll-mt-24">
      <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
        Publieke argumenten onderzocht
      </h2>
      {dossier.proef ? (
        <p
          className="rounded-xl p-4 text-sm leading-relaxed"
          style={{ background: "var(--notice-bg)", border: "1px solid var(--notice-border)", color: "var(--foreground)" }}
        >
          {dossier.toelichting}
        </p>
      ) : (
        <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
          {dossier.toelichting}
        </p>
      )}
      <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
        {t.inzendingen} inzendingen zijn samengevat tot {t.uniekeArgumenten} unieke argumenten. Herhaling telt niet als extra bewijs.
      </p>
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {TELLEN.map((rij) => (
          <div key={rij.sleutel} className="rounded-xl p-4" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
            <dt className="text-sm" style={{ color: "var(--muted)" }}>
              {rij.label}
            </dt>
            <dd className="text-3xl font-bold tabular-nums" style={{ color: "var(--foreground)" }}>
              {t[rij.sleutel]}
            </dd>
          </div>
        ))}
      </dl>
      <div className="space-y-3">
        {dossier.hypotheses.map((h) => (
          <details key={h.id} id={h.id} className="rounded-xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
            <summary className="cursor-pointer space-y-2">
              <span className="flex flex-wrap gap-1.5">
                <StatusBadge status={h.statusLabel} />
                <span
                  className="inline-flex text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ color: "var(--muted)", border: "1px solid var(--card-border)" }}
                >
                  Effect op de berekening: {h.invloedOpScore === "geen" ? "geen" : "via herberekening"}
                </span>
              </span>
              <span className="block font-semibold" style={{ color: "var(--foreground)" }}>
                {h.hypothese}
              </span>
            </summary>
            <div className="mt-4 space-y-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              <p>
                <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                  Klasse.{" "}
                </span>
                {h.classificatieLabel}. Status: {h.statusLabel}.
              </p>
              <p>
                <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                  Soort.{" "}
                </span>
                {h.soort ? SOORT[h.soort] ?? h.soort : "Geen apart onderzoeksresultaat."}
              </p>
              <p>
                <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                  Conclusie.{" "}
                </span>
                {h.conclusie}
              </p>
              {h.onderbouwing && h.onderbouwing !== h.conclusie ? (
                <p>
                  <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                    Onderbouwing.{" "}
                  </span>
                  {h.onderbouwing}
                </p>
              ) : null}
              <p>
                <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                  Onzekerheid.{" "}
                </span>
                {h.onzekerheid}
              </p>
              <p>
                {h.invloedOpScore === "geen" ? null : "Invloed op de berekening: alleen via een herberekend dossier."}
                {h.beleidVeranderd === true ? " Het rekenmodel koos daarna een ander pakket." : ""}
                {h.beleidVeranderd === false ? " Het pakket bleef gelijk." : ""}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
