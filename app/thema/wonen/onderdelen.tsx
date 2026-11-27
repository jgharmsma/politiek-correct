// Gedeelde bouwstenen voor de themapagina's (methodiek H10, laag 1 en 2). De drie schalen staan in app/components/scoretaal.tsx.

export const GROEP: Record<string, string> = {
  "eigenaar-bewoner": "Eigenaar-bewoners",
  "huur-met-huurtoeslag": "Huurders met huurtoeslag",
  "huur-zonder-huurtoeslag": "Huurders zonder huurtoeslag",
  institutioneel: "Bewoners van instellingen",
  "dak-en-thuisloos": "Dak- en thuislozen",
  "overig-particulier": "Overige inwoners",
  "particuliere-verhuurders": "Particuliere verhuurders",
  // Bestaanszekerheid (indeling naar voornaamste inkomensbron, CBS).
  werknemer: "Werknemers",
  zelfstandige: "Zelfstandigen",
  werkloosheidsuitkering: "Mensen met een WW-uitkering",
  "sociale-voorziening": "Mensen met bijstand of een andere sociale voorziening",
  arbeidsongeschikt: "Arbeidsongeschikten",
  pensioen: "Gepensioneerden",
  "schoolkind-student": "Scholieren en studenten",
  "overig-zonder-inkomen": "Overige mensen zonder inkomen",
  "overig-buiten-statistiek": "Overige inwoners",
};

export function Blok({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
        {titel}
      </h2>
      {children}
    </section>
  );
}

export function Tekst({ children }: { children: React.ReactNode }) {
  return (
    <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
      {children}
    </p>
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex text-xs font-semibold px-2 py-0.5 rounded-full"
      style={{ color: "var(--muted)", background: "var(--background)", border: "1px solid var(--card-border)" }}
    >
      {children}
    </span>
  );
}

export function Kaart({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl p-5 ${className}`} style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
      {children}
    </div>
  );
}

/** Korte publieksnaam per meetellend subdoel; de volledige definitie staat in het veld indicator. */
export const SUBDOEL: Record<string, string> = {
  armoederisico: "Armoederisico",
  armoedekloof: "Hoe ver mensen onder de armoedegrens zitten",
  "niet-gebruik-bijstand": "Bijstand die mensen niet aanvragen",
  "betalingsachterstand-lage-inkomens": "Betalingsachterstanden, lage inkomens",
  "problematische-schulden-register": "Problematische schulden",
  "armoederisico-65plus": "Armoederisico, 65-plussers",
  "niet-gebruik-aio": "AIO die ouderen niet aanvragen",
  "niet-gebruik-zorgtoeslag": "Zorgtoeslag die mensen niet aanvragen",
  "niet-gebruik-huurtoeslag": "Huurtoeslag die mensen niet aanvragen",
  "uitvoeringslast-toeslagen": "Gedoe met toeslagen",
  "armoede-arbeidsongeschikten": "Armoede, arbeidsongeschikten",
  "participatie-wga-gedeeltelijk": "Betaald werk, gedeeltelijk arbeidsongeschikten",
  woningtekort: "Woningtekort",
  "overbewoning-lage-inkomens": "Te krap wonen, lage inkomens",
  "overbewoning-jongvolwassenen": "Te krap wonen, twintigers",
  "overbelasting-lage-inkomens": "Te hoge woonlasten, lage inkomens",
  "overbelasting-huur-marktprijs": "Te hoge woonlasten, huurders tegen marktprijs",
  "overbelasting-jong-laag": "Te hoge woonlasten, twintigers met een laag inkomen",
  "prijs-inkomen": "Huizenprijs tegenover inkomen",
  "warm-wonen-lage-inkomens": "Huis niet warm genoeg, lage inkomens",
  "uitstoot-huishoudens": "Uitstoot van huishoudens",
  "dakloze-mensen": "Dakloosheid",
  "zware-woondeprivatie-laag": "Krappe woning met gebreken, lage inkomens",
  "zware-woondeprivatie-kinderen": "Krappe woning met gebreken, kinderen",
};

const MEETLAT: Record<string, { uitleg: string; woorden: [string, string, string, string, string] }> = {
  eu27: {
    uitleg: "vergeleken met de EU-landen",
    woorden: ["bij de zwakste landen van Europa", "onder het Europese midden", "rond het Europese midden", "boven het Europese midden", "bij de beste landen van Europa"],
  },
  anker: {
    uitleg: "vergeleken met een vast doel",
    woorden: ["ver van het doel", "nog niet bij het doel", "nog niet bij het doel", "nog niet bij het doel", "dicht bij het doel"],
  },
  "nl-25jaar": {
    uitleg: "vergeleken met Nederland in eerdere jaren",
    woorden: ["bij de slechtste jaren", "slechter dan meestal", "rond het gemiddelde", "beter dan meestal", "bij de beste jaren"],
  },
};

const MEETLAT_ONBEKEND = { uitleg: "op een vaste schaal", woorden: ["laag", "laag", "rond het midden", "hoog", "hoog"] as [string, string, string, string, string] };

/** Stand in woorden: 0-100 in vijf even brede stappen op de meetlat van het subdoel. */
export function standWoord(score: number, basis: string | null): string {
  const m = MEETLAT[basis ?? ""] ?? MEETLAT_ONBEKEND;
  return m.woorden[Math.min(4, Math.max(0, Math.floor(score / 20)))];
}

export function meetlatUitleg(basis: string | null): string {
  return (MEETLAT[basis ?? ""] ?? MEETLAT_ONBEKEND).uitleg;
}
