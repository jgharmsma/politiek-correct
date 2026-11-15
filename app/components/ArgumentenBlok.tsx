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
            <summary className="cursor-pointer font-semibold" style={{ color: "var(--foreground)" }}>
              {h.hypothese}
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
              <p>
                <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                  Onderbouwing.{" "}
                </span>
                {h.onderbouwing}
              </p>
              <p>
                <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                  Onzekerheid.{" "}
                </span>
                {h.onzekerheid}
              </p>
              <p>
                Invloed op de beleidsscore: {h.invloedOpScore === "geen" ? "geen" : "alleen via een herberekend dossier"}.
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
