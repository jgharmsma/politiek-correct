// Gedeelde bouwstenen voor de themapagina's (methodiek H10, laag 1 en 2); begonnen bij Wonen.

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

export const fmt = (n: number, d = 0) => {
  // Afronden vóór opmaak, zodat -0,3 niet als "-0" verschijnt.
  const r = Math.round(n * 10 ** d) / 10 ** d;
  return (Object.is(r, -0) ? 0 : r).toLocaleString("nl-NL", { maximumFractionDigits: d, minimumFractionDigits: d });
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

export function Alineas({ teksten }: { teksten: string[] }) {
  return (
    <>
      {teksten.map((t, i) => (
        <Tekst key={i}>{t}</Tekst>
      ))}
    </>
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

/** Verbeterruimte met plusteken, zodat hij niet als cijfer van 100 leest. */
export const plus = (n: number) => (Math.round(n) > 0 ? `+${fmt(n)}` : fmt(n));

/** Vóór methodiek 1.12 berekend: de score wordt herzien (v1.12, eerlijk schatten). */
export const wordtHerzien = (methodiek: string) => methodiek.split(".").map(Number).reduce((a, x, i) => a + x / 1000 ** i, 0) < 1.012;

/** Duiding van de ruimte voor beter beleid (methodiek 4.3, v1.13), op de voorzichtige schatting. */
export const DUIDING: Record<string, string> = {
  geen: "geen aantoonbaar beter beleid gevonden",
  klein: "klein verschil met het beste gevonden beleid",
  beperkt: "beperkt beter beleid gevonden",
  duidelijk: "duidelijk beter beleid gevonden",
  veel: "veel beter beleid gevonden",
};

/** Uitleg bij de ruimte voor beter beleid (v1.13): wat een punt is en hoe de duiding werkt. */
export function LeesRuimte({ thema = false }: { thema?: boolean }) {
  return (
    <Kaart className="space-y-2">
      <p className="font-semibold" style={{ color: "var(--foreground)" }}>
        Hoe je de verbeterruimte leest
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        De verbeterruimte (in de methodiek: ruimte voor beter beleid) zegt hoeveel beter het beste alternatief dat we konden onderbouwen uitpakt dan het huidige beleid, opgeteld over
        de doelen {thema ? "van een onderdeel" : "van dit onderdeel"}, de kosten en de bijeffecten. Eén punt is één punt op de meetlat van één doel. Ter vergelijking: een klein effect op één doel
        is 2 punten, een groot effect 10, en 100 euro per huishouden per jaar ook 10. 0 betekent dat we geen beter beleid vonden; dat
        is iets anders dan perfect beleid. Het is geen cijfer van 100: hoger betekent meer te verbeteren, en het getal kan boven de 100 uitkomen. Hoe het gaat, staat bij &quot;Hoe het nu gaat&quot;, op een eigen schaal van 0 tot 100 waar hoger beter is.
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        De woorden volgen vaste grenzen op de voorzichtige schatting: onder 10 klein verschil, 10 tot 25 beperkt beter beleid, 25
        tot 50 duidelijk beter beleid en vanaf 50 veel beter beleid. Voor veel maatregelen bestaat geen doorrekening van een planbureau. Dan schatten we
        richting en grootte zelf, zo eerlijk mogelijk en met een marge: hoe breder de marge, hoe minder zeker.
      </p>
    </Kaart>
  );
}

/** Eén vaste uitleg over schatten en onzekerheid, in plaats van een bewijslabel bij elk getal (v1.11.1). */
export function LeesUitleg({ herzien = false }: { herzien?: boolean }) {
  return (
    <Kaart className="space-y-2">
      <p className="font-semibold" style={{ color: "var(--foreground)" }}>
        Hoe je de beleidsscore leest
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        De beleidsscore zegt hoe dicht het huidige beleid zit bij het beste alternatief dat we konden onderbouwen. Een hoge score
        betekent dat we nog geen aantoonbaar beter beleid vonden, niet dat het goed gaat. Hoe het gaat, staat bij &quot;Hoe het
        ervoor staat&quot;. Voor veel maatregelen bestaat geen doorrekening van een planbureau. Dan schatten we richting en grootte van
        het effect zelf, met een marge: hoe breder de marge, hoe minder zeker. Maatregelen waarvan we de kosten niet konden schatten,
        laten we voorlopig staan zoals ze zijn. Daardoor kan de score het huidige beleid gunstiger voorstellen dan het is.
      </p>
      {herzien ? (
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          <strong style={{ color: "var(--foreground)" }}>Wordt opnieuw onderzocht.</strong> We hebben de regels voor schatten
          aangescherpt: kosten worden altijd geschat en een effect zonder duidelijke richting telt niet meer als nul. Dit onderdeel
          is nog volgens de oude regels berekend. De score stelt het huidige beleid daardoor waarschijnlijk te gunstig voor.
        </p>
      ) : null}
    </Kaart>
  );
}
