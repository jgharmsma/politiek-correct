import { test } from "node:test";
import assert from "node:assert/strict";
import { rekenFormule } from "./expressie";
import { berekenSubthema, bijeffectPunten, duidingVan, INDICATIEF_KLASSE, marges, MARGE_RANDJE, schaalScore, telAlsBewijs, uitsplitsing, varianten } from "./subthema";
import { maakRng, mediaan, trekKosten } from "./kans";
import { Dossier, DossierMaatregel, Kader, ScoringMaatregel } from "./types";

const kader: Kader = {
  thema: "test",
  status: "goedgekeurd",
  huishoudens: { aantal: 8_000_000 },
  groepsindeling: {
    groepen: [
      { id: "arm", naam: "Weinig buffer", aantalPersonen: 2_000_000, kwetsbaar: true },
      { id: "rest", naam: "Overig", aantalPersonen: 8_000_000, kwetsbaar: false },
    ],
  },
  subthemas: [
    {
      id: "sub",
      naam: "Sub",
      subdoelen: [
        {
          id: "aanbod",
          rol: "doel",
          richting: "hoger-beter",
          huidig: { waarde: 50 },
          schaal: { p10: 0, p90: 100 },
          schaalAlternatief: { p25: 25, p75: 75 },
          basislijn: { "2030": { waarde: 50, laag: 48, hoog: 52 }, "2035": { waarde: 50, laag: 48, hoog: 52 } },
          uitkomstdoelen: ["D1"],
        },
        {
          id: "last",
          rol: "verdeling",
          richting: "lager-beter",
          huidig: { waarde: 40 },
          schaal: { p10: 20, p90: 60 },
          schaalAlternatief: { p25: 30, p75: 50 },
          basislijn: { "2030": { waarde: 40 }, "2035": { waarde: 40 } },
          uitkomstdoelen: ["D4"],
        },
        { id: "kosten", rol: "kosten", richting: "lager-beter" },
      ],
    },
  ],
};

function maatregel(id: string, effect2030: number, extra: Partial<ScoringMaatregel> = {}): ScoringMaatregel {
  return {
    id,
    effecten: [
      { subdoel: "aanbod", soort: "direct-gemeten", "2030": { waarde: effect2030, laag: effect2030 * 0.8, hoog: effect2030 * 1.2 }, "2035": { waarde: effect2030 } },
    ],
    groepseffecten: [
      { groep: "arm", score: "0" },
      { groep: "rest", score: effect2030 > 0 ? "+" : "0" },
    ],
    toetsen: { juridisch: "past" },
    ...extra,
  };
}

function dossier(maatregelen: DossierMaatregel[], scoring: ScoringMaatregel[], runs = 1): Dossier {
  return {
    thema: "test",
    subthema: "sub",
    status: "goedgekeurd",
    maatregelen,
    scoringen: Array.from({ length: runs }, (_, n) => ({ run: { nummer: n + 1, soort: "normaal" as const }, maatregelen: scoring })),
  };
}

const gratis = { waarde: 0 };
const opties = { iteraties: 300, gevoeligheid: false };

test("schaalscore houdt rekening met richting en begrenst op 0-100", () => {
  const [aanbod, last] = kader.subthemas[0].subdoelen;
  assert.equal(schaalScore(50, aanbod), 50);
  assert.equal(schaalScore(150, aanbod), 100);
  assert.equal(schaalScore(20, last), 100);
  assert.equal(schaalScore(60, last), 0);
  assert.equal(schaalScore(30, last, "p25p75"), 100);
});

test("formules rekenen correct en weigeren alles behalve rekenkunde", () => {
  assert.equal(rekenFormule("basis * (1 + groei) - 2", { basis: 10, groei: 0.5 }), 13);
  assert.equal(rekenFormule("-a / 4", { a: 8 }), -2);
  assert.throws(() => rekenFormule("process.exit(1)", {}));
  assert.throws(() => rekenFormule("onbekend * 2", {}));
  assert.throws(() => rekenFormule("1 +", {}));
});

test("zonder maatregelen met effect blijft huidig beleid staan en is er geen aantoonbaar verschil", () => {
  const d = dossier([{ id: "a", onderdeelHuidigBeleid: true, kosten: gratis }], [maatregel("a", 0)]);
  const r = berekenSubthema(kader, d, opties);
  assert.deepEqual(r.voorstel.maatregelIds, ["a"]);
  assert.equal(r.verschilAantoonbaar, false);
  assert.equal(r.verschil.p50, 0);
  assert.equal(r.beleidsscore.p50, 100);
});

test("beleidsscore hangt af van de achterstand op het AI-voorstel, niet van de positie in Europa", () => {
  const maatregelen: DossierMaatregel[] = [
    { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
    { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
  ];
  const scoring = [maatregel("a", 0), maatregel("b", 10)];
  const top: Kader = JSON.parse(JSON.stringify(kader));
  top.subthemas[0].subdoelen[0].basislijn = { "2030": { waarde: 90 }, "2035": { waarde: 90 } };
  const laag: Kader = JSON.parse(JSON.stringify(kader));
  laag.subthemas[0].subdoelen[0].basislijn = { "2030": { waarde: 10 }, "2035": { waarde: 10 } };
  const rTop = berekenSubthema(top, dossier(maatregelen, scoring), opties);
  const rLaag = berekenSubthema(laag, dossier(maatregelen, scoring), opties);
  assert.ok(rTop.huidigBeleid.p50 > rLaag.huidigBeleid.p50 + 30);
  assert.ok(Math.abs(rTop.beleidsscore.p50 - rLaag.beleidsscore.p50) < 1);
  assert.ok(rTop.beleidsscore.p50 < 100);
});

test("een gratis maatregel met duidelijk effect wordt gekozen en is reproduceerbaar", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [maatregel("a", 0), maatregel("b", 10)]
  );
  const r1 = berekenSubthema(kader, d, opties);
  const r2 = berekenSubthema(kader, d, opties);
  assert.deepEqual(r1.voorstel.toegevoegd, ["b"]);
  assert.ok(r1.verschilAantoonbaar);
  assert.ok(r1.aiVoorstel.p50 > r1.huidigBeleid.p50);
  assert.deepEqual(r1, r2);
  assert.equal(r1.breedte.positief, 0.8);
});

test("kosten tellen mee: hetzelfde effect voor veel geld verliest van niets doen", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "duur", onderdeelHuidigBeleid: false, kosten: { waarde: 8000 } },
    ],
    [maatregel("a", 0), maatregel("duur", 2)]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.deepEqual(r.voorstel.toegevoegd, []);
});

test("harde regels: strijdig recht, conflicten en sterke achteruitgang van kwetsbaren worden uitgesloten", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "strijdig", onderdeelHuidigBeleid: false, kosten: gratis },
      { id: "kwetsbaar", onderdeelHuidigBeleid: false, kosten: gratis },
      { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
      { id: "c", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [
      maatregel("a", 0),
      maatregel("strijdig", 30, { toetsen: { juridisch: "strijdig" } }),
      maatregel("kwetsbaar", 30, { groepseffecten: [{ groep: "arm", score: "--" }, { groep: "rest", score: "++" }] }),
      maatregel("b", 10, { conflicteertMet: ["c"] }),
      maatregel("c", 8),
    ]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.ok(!r.voorstel.maatregelIds.includes("strijdig"));
  assert.ok(!r.voorstel.maatregelIds.includes("kwetsbaar"));
  assert.ok(!(r.voorstel.maatregelIds.includes("b") && r.voorstel.maatregelIds.includes("c")));
  assert.ok(r.voorstel.maatregelIds.includes("b"));
});

test("een conflict binnen het huidige beleid blokkeert geen alternatief (H6.2 regel 4)", () => {
  const d = dossier(
    [
      { id: "h1", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "h2", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "nieuw", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [maatregel("h1", 30, { conflicteertMet: ["h2"] }), maatregel("h2", 30), maatregel("nieuw", 20)]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.deepEqual([...r.voorstel.maatregelIds].sort(), ["h1", "h2", "nieuw"]);
});

test("overlap trekt een effect hoogstens één keer af, ook bij meerdere overlappende paren (v1.10)", () => {
  const d = dossier(
    [
      { id: "h1", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "h2", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "h3", onderdeelHuidigBeleid: true, kosten: gratis },
    ],
    [
      maatregel("h1", 10),
      maatregel("h2", 10),
      maatregel("h3", 10, { overlapMet: [{ maatregel: "h1", subdoel: "aanbod", factor: 1 }, { maatregel: "h2", subdoel: "aanbod", factor: 1 }] }),
    ]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.deepEqual(r.voorstel.geschrapt, []);
});

test("een conflict uit één van drie runs sluit niets uit; een meerderheid wel (v1.10)", () => {
  const ms = [
    { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
    { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
    { id: "c", onderdeelHuidigBeleid: false, kosten: gratis },
  ];
  const run = (nummer: number, conflict: boolean) => ({
    run: { nummer, soort: "normaal" as const },
    maatregelen: [maatregel("a", 0), maatregel("b", 10, conflict ? { conflicteertMet: ["c"] } : {}), maatregel("c", 8)],
  });
  const maak = (vlaggen: boolean[]): Dossier => ({ ...dossier(ms, []), scoringen: vlaggen.map((v, n) => run(n + 1, v)) });
  const een = berekenSubthema(kader, maak([true, false, false]), opties);
  assert.ok(een.voorstel.maatregelIds.includes("b") && een.voorstel.maatregelIds.includes("c"));
  const twee = berekenSubthema(kader, maak([true, true, false]), opties);
  assert.ok(!(twee.voorstel.maatregelIds.includes("b") && twee.voorstel.maatregelIds.includes("c")));
});

test("een maatregel met dekking uit een ander instrument komt alleen samen met dat instrument in het pakket (v1.10)", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "besteding", onderdeelHuidigBeleid: false, kosten: gratis, dekking: { eigen: true, vereist: ["heffing"] } },
      { id: "heffing", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [maatregel("a", 0), maatregel("besteding", 20), maatregel("heffing", -50)]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.ok(!r.voorstel.maatregelIds.includes("besteding"));
  assert.ok(r.uitgesloten.some((u) => u.reden === "dekking: besteding vereist heffing"));
});

test("een variant die een huidige maatregel vervangt telt alleen het verschil, en de huidige maatregel geldt als geschrapt (v1.10)", () => {
  const d = dossier(
    [
      { id: "h", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "v", onderdeelHuidigBeleid: false, kosten: gratis, vervangt: "h" },
      { id: "w", onderdeelHuidigBeleid: false, kosten: gratis, vervangt: "h" },
    ],
    [maatregel("h", 10), maatregel("v", 5), maatregel("w", 3)]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.deepEqual(r.voorstel.toegevoegd, ["v"]);
  assert.deepEqual(r.voorstel.geschrapt, ["h"]);
});

test("een variant die meer huidige maatregelen vervangt, schrapt ze allemaal en sluit andere varianten van elk uit (v1.13)", () => {
  const d = dossier(
    [
      { id: "h1", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "h2", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "v", onderdeelHuidigBeleid: false, kosten: gratis, vervangt: ["h1", "h2"] },
      { id: "w", onderdeelHuidigBeleid: false, kosten: gratis, vervangt: "h2" },
    ],
    [maatregel("h1", 10), maatregel("h2", 10), maatregel("v", 5), maatregel("w", 5)]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.deepEqual(r.voorstel.toegevoegd, ["v"]);
  assert.deepEqual([...r.voorstel.geschrapt].sort(), ["h1", "h2"]);
});

test("een vast conflict uit de inventaris houdt twee maatregelen uit hetzelfde pakket, ook zonder conflict in de runs (v1.13)", () => {
  const maak = (vast: boolean) =>
    dossier(
      [
        { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
        { id: "b", onderdeelHuidigBeleid: false, kosten: gratis, ...(vast ? { conflicteertMet: ["c"] } : {}) },
        { id: "c", onderdeelHuidigBeleid: false, kosten: gratis },
      ],
      [maatregel("a", 0), maatregel("b", 5), maatregel("c", 4)]
    );
  assert.deepEqual([...berekenSubthema(kader, maak(false), opties).voorstel.toegevoegd].sort(), ["b", "c"]);
  assert.deepEqual(berekenSubthema(kader, maak(true), opties).voorstel.toegevoegd, ["b"]);
});

test("een vooraf samengesteld pakket telt ook als aanvulling op het huidige beleid (v1.13)", () => {
  // Meer dan VOLLEDIG_ZOEKEN_MAX maatregelen, zodat alleen pakketten en lokaal zoeken tellen.
  const huidige = Array.from({ length: 25 }, (_, i) => `h${i}`);
  const d = dossier(
    [
      ...huidige.map((id) => ({ id, onderdeelHuidigBeleid: true, kosten: gratis })),
      // e1 en e2 hebben elkaar nodig, zodat lokaal zoeken (één maatregel per stap) ze niet vindt.
      { id: "e1", onderdeelHuidigBeleid: false, kosten: gratis, dekking: { eigen: true, vereist: ["e2"] } },
      { id: "e2", onderdeelHuidigBeleid: false, kosten: gratis, dekking: { eigen: true, vereist: ["e1"] } },
    ],
    [...huidige.map((id) => maatregel(id, 3)), maatregel("e1", 4), maatregel("e2", 4)]
  );
  d.pakketten = [{ id: "p-expert-1", maatregelIds: ["e1", "e2"] }];
  const r = berekenSubthema(kader, d, opties);
  assert.deepEqual([...r.voorstel.toegevoegd].sort(), ["e1", "e2"]);
  assert.deepEqual(r.voorstel.geschrapt, []);
});

test("een indicatief effect met klasse en richting ? telt als 0, niet als NaN", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "b", onderdeelHuidigBeleid: true, kosten: gratis },
    ],
    [
      maatregel("a", 0),
      maatregel("b", 0, { effecten: [{ subdoel: "aanbod", soort: "indicatief", klasse: "?" as never, richting: "?" as never }] }),
    ]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.ok(Number.isFinite(r.huidigBeleid.p50) && Number.isFinite(r.beleidsscore.p50));
});

test("een afgeleid effect zonder variabele met bron telt niet als bewijs (v1.10)", () => {
  const nul = { subdoel: "aanbod", soort: "afgeleid" as const, afleiding: { variabelen: {}, formule2030: "0", formule2035: "0" } };
  const metBron = { ...nul, afleiding: { variabelen: { e: { waarde: 1, laag: 1, hoog: 1, bron: { id: "X-001" } } }, formule2030: "e", formule2035: "e" } };
  assert.equal(telAlsBewijs(nul), false);
  assert.equal(telAlsBewijs(metBron as never), true);
  assert.equal(telAlsBewijs({ ...metBron, aanname: true } as never), false);
});

test("een effect op het kostensubdoel telt niet mee voor het bewijslabel (v1.10)", () => {
  const kostenrij = { subdoel: "kosten", soort: "afgeleid" as const, afleiding: { variabelen: { k: { waarde: 5, laag: 5, hoog: 5, bron: { id: "X-001" } } }, formule2030: "k", formule2035: "k" } };
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [maatregel("a", 0, { effecten: [] }), maatregel("b", 10, { effecten: [{ subdoel: "aanbod", soort: "indicatief", klasse: "middel", richting: "positief" }, kostenrij as never] })]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.equal(r.bewijs.aandeelGekwantificeerd, 0);
});

test("een vangnet in het pakket kan sterke achteruitgang van kwetsbaren herstellen", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "kwetsbaar", onderdeelHuidigBeleid: false, kosten: gratis },
      { id: "vangnet", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [
      maatregel("a", 0),
      maatregel("kwetsbaar", 30, { groepseffecten: [{ groep: "arm", score: "--" }, { groep: "rest", score: "++" }] }),
      maatregel("vangnet", 0, { groepseffecten: [{ groep: "arm", score: "++" }, { groep: "rest", score: "0" }] }),
    ]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.deepEqual([...r.voorstel.toegevoegd].sort(), ["kwetsbaar", "vangnet"]);
});

test("de laagste inkomensgroep geldt altijd als kwetsbaar", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "regressief", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [maatregel("a", 0), maatregel("regressief", 30, { inkomenseffecten: { laag: "--", midden: "+", hoog: "++" } })]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.deepEqual(r.voorstel.toegevoegd, []);
  assert.ok(r.uitgesloten.some((u) => u.reden.includes("laagste inkomensgroep")));
});

test("overlap voorkomt dubbeltelling", () => {
  const maatregelen: DossierMaatregel[] = [
    { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
    { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
    { id: "c", onderdeelHuidigBeleid: false, kosten: gratis },
  ];
  const zonder = berekenSubthema(kader, dossier(maatregelen, [maatregel("a", 0), maatregel("b", 10), maatregel("c", 10)]), opties);
  const met = berekenSubthema(
    kader,
    dossier(maatregelen, [maatregel("a", 0), maatregel("b", 10, { overlapMet: [{ maatregel: "c", subdoel: "aanbod", factor: 1 }] }), maatregel("c", 10)]),
    opties
  );
  assert.ok(met.aiVoorstel.p50 < zonder.aiVoorstel.p50 - 2);
});

test("afgeleide effecten worden uit de formule berekend, niet uit de ingevulde waarde", () => {
  const afgeleid = maatregel("b", 0, {
    effecten: [
      {
        subdoel: "aanbod",
        soort: "afgeleid",
        "2030": { waarde: 999 },
        afleiding: { variabelen: { basis: { waarde: 100 }, el: { waarde: 0.1 } }, formule2030: "basis * el", formule2035: "basis * el" },
      },
    ],
  });
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [maatregel("a", 0), afgeleid]
  );
  const r = berekenSubthema(kader, d, opties);
  const aanbod = r.subdoelen.find((s) => s.id === "aanbod")!;
  assert.ok(Math.abs(aanbod.aiVoorstel.p50 - 60) < 1.5, `verwacht ~60, kreeg ${aanbod.aiVoorstel.p50}`);
});

test("effecten buiten de schaal tellen mee in keuze en verschil, de getoonde score blijft 0-100", () => {
  const buiten: Kader = JSON.parse(JSON.stringify(kader));
  const aanbod = buiten.subthemas[0].subdoelen[0];
  aanbod.basislijn = { "2030": { waarde: -50 }, "2035": { waarde: -50 } };
  aanbod.huidig = { waarde: -50 };
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [maatregel("a", 0), maatregel("b", 20)]
  );
  const r = berekenSubthema(buiten, d, opties);
  assert.deepEqual(r.voorstel.toegevoegd, ["b"]);
  assert.ok(r.verschilAantoonbaar);
  assert.equal(r.subdoelen.find((s) => s.id === "aanbod")!.aiVoorstel.p50, 0);
});

test("indicatorwaarden blijven binnen het fysieke bereik", () => {
  const k: Kader = JSON.parse(JSON.stringify(kader));
  const last = k.subthemas[0].subdoelen[1];
  last.eenheid = "% van de huishoudens";
  last.schaal = { p10: -20, p90: 60 };
  last.basislijn = { "2030": { waarde: 2, laag: -30, hoog: 4 }, "2035": { waarde: 2, laag: -30, hoog: 4 } };
  const d = dossier([{ id: "a", onderdeelHuidigBeleid: true, kosten: gratis }], [maatregel("a", 0)]);
  const r = berekenSubthema(k, d, opties);
  // Waarde kan niet onder 0% komen, dus de score kan niet boven (60-0)/(60+20) = 75 uitkomen.
  assert.ok(r.subdoelen.find((s) => s.id === "last")!.huidigBeleid.p90 <= 75 + 1e-9);
});

test("neveneffecten tellen ook mee als een subdoel hetzelfde uitkomstdoel als label draagt", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    // aanbod draagt label D1; een sterk negatief neveneffect op D1 moet de keuze toch kunnen tegenhouden
    [maatregel("a", 0), maatregel("b", 1, { neveneffecten: [{ uitkomstdoel: "D1", score: -2 }, { uitkomstdoel: "D4", score: -2 }] })]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.deepEqual(r.voorstel.toegevoegd, []);
});

test("een afwijkende spiegelrun telt mee als onzekerheid", () => {
  const maatregelen: DossierMaatregel[] = [
    { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
    { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
  ];
  const normaal = dossier(maatregelen, [maatregel("a", 0), maatregel("b", 10)]);
  const metSpiegel: Dossier = {
    ...normaal,
    scoringen: [...normaal.scoringen, { run: { nummer: "S", soort: "spiegel" }, maatregelen: [maatregel("a", 0), maatregel("b", -10)] }],
  };
  assert.deepEqual(berekenSubthema(kader, normaal, opties).voorstel.toegevoegd, ["b"]);
  assert.deepEqual(berekenSubthema(kader, metSpiegel, opties).voorstel.toegevoegd, []);
});

test("gevoeligheidsanalyse draait varianten en meldt robuustheid", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [maatregel("a", 0), maatregel("b", 10)]
  );
  const r = berekenSubthema(kader, d, { iteraties: 200 });
  assert.equal(r.gevoeligheid.length, 3);
  assert.equal(typeof r.robuust, "boolean");
  assert.ok(r.controle && r.controle.voorzichtig > 0);
  assert.equal(r.bewijs.label, "sterk");
});

test("v1.6: een maatregel met onbekende kosten blijft in de stand van het huidige beleid", () => {
  const maatregelen: DossierMaatregel[] = [
    { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
    { id: "b", onderdeelHuidigBeleid: false, kosten: gratis, kostenStatus: "onbekend" },
  ];
  const r = berekenSubthema(kader, dossier(maatregelen, [maatregel("a", 0), maatregel("b", 10)]), opties);
  assert.deepEqual(r.voorstel.toegevoegd, []);
  const geschat = maatregelen.map((m) => (m.id === "b" ? { ...m, kostenStatus: "geschat" as const } : m));
  assert.deepEqual(berekenSubthema(kader, dossier(geschat, [maatregel("a", 0), maatregel("b", 10)]), opties).voorstel.toegevoegd, ["b"]);
});

test("v1.6: een afgeleid effect op een aanname telt voor het bewijslabel als indicatief", () => {
  const b = maatregel("b", 10);
  b.effecten = b.effecten.map((e) => ({ ...e, aanname: true }));
  const r = berekenSubthema(kader, dossier([{ id: "b", onderdeelHuidigBeleid: false, kosten: gratis }], [b]), opties);
  assert.deepEqual(r.voorstel.toegevoegd, ["b"]);
  assert.equal(r.bewijs.label, "zwak");
});

test("v1.6: overlap geldt ook voor neveneffecten", () => {
  const maatregelen: DossierMaatregel[] = [
    { id: "a", onderdeelHuidigBeleid: false, kosten: gratis },
    { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
  ];
  const neven = { neveneffecten: [{ uitkomstdoel: "D5", score: 2 }] };
  const los = [maatregel("a", 0, neven), maatregel("b", 0, neven)];
  const metOverlap = [
    maatregel("a", 0, { ...neven, overlapMet: [{ maatregel: "b", subdoel: "aanbod", factor: 1 }] }),
    maatregel("b", 0, neven),
  ];
  const r1 = berekenSubthema(kader, dossier(maatregelen, los), opties);
  const r2 = berekenSubthema(kader, dossier(maatregelen, metOverlap), opties);
  // Wat b toevoegt bovenop a, moet met volledige overlap veel kleiner zijn dan zonder overlap.
  const extra = (r: typeof r1) => {
    const v = (ids: string[]) => r.kandidaten.find((k) => k.maatregelIds.join() === ids.join())!.verwacht;
    return v(["a", "b"]) - v(["a"]);
  };
  assert.ok(extra(r2) < extra(r1) / 2);
});

test("H11.34: een kwetsbare groep uit de extra indeling wordt beschermd, maar telt niet voor de breedte", () => {
  const metExtra: Kader = structuredClone(kader);
  metExtra.groepsindeling.extraIndeling = {
    teltMeeVoorHardeRegel: true,
    groepen: [{ id: "extra", naam: "Extra", aantalPersonen: 1000, kwetsbaar: true } as Kader["groepsindeling"]["groepen"][number]],
  };
  const maatregelen: DossierMaatregel[] = [{ id: "b", onderdeelHuidigBeleid: false, kosten: gratis }];
  const b = maatregel("b", 10);
  b.groepseffecten = [...b.groepseffecten, { groep: "extra", score: "--" }];
  assert.deepEqual(berekenSubthema(kader, dossier(maatregelen, [b]), opties).voorstel.toegevoegd, ["b"]);
  const r = berekenSubthema(metExtra, dossier(maatregelen, [b]), opties);
  assert.deepEqual(r.voorstel.toegevoegd, []);
  const zonderSchade = maatregel("b", 10);
  const r2 = berekenSubthema(metExtra, dossier(maatregelen, [zonderSchade]), opties);
  assert.ok(r2.breedte.perGroep.every((g) => g.groep !== "extra"));
});

test("H11.45: overlap kort alleen neveneffecten op hetzelfde uitkomstdoel", () => {
  const maatregelen: DossierMaatregel[] = [
    { id: "a", onderdeelHuidigBeleid: false, kosten: gratis },
    { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
  ];
  const overlap = { overlapMet: [{ maatregel: "b", subdoel: "aanbod", factor: 1 }] };
  const los = [maatregel("a", 0, { neveneffecten: [{ uitkomstdoel: "D4", score: 1 }] }), maatregel("b", 0, { neveneffecten: [{ uitkomstdoel: "D7", score: 1 }] })];
  const met = [maatregel("a", 0, { ...overlap, neveneffecten: [{ uitkomstdoel: "D4", score: 1 }] }), maatregel("b", 0, { neveneffecten: [{ uitkomstdoel: "D7", score: 1 }] })];
  const waarde = (r: ReturnType<typeof berekenSubthema>) => r.kandidaten.find((k) => k.maatregelIds.join() === "a,b")!.verwacht;
  assert.equal(waarde(berekenSubthema(kader, dossier(maatregelen, met), opties)), waarde(berekenSubthema(kader, dossier(maatregelen, los), opties)));
});

test("v1.11: een maatregel met hoofddoel buiten het subthema blijft staan, ook als hij hier alleen kost", () => {
  const zorg = { id: "zorg", onderdeelHuidigBeleid: true, kosten: { waarde: 2000 } };
  const scoring = [maatregel("a", 0), maatregel("zorg", 0)];
  const zonder = berekenSubthema(kader, dossier([{ id: "a", onderdeelHuidigBeleid: true, kosten: gratis }, zorg], scoring), opties);
  assert.ok(zonder.voorstel.geschrapt.includes("zorg"));
  const met = berekenSubthema(
    kader,
    dossier([{ id: "a", onderdeelHuidigBeleid: true, kosten: gratis }, { ...zorg, doelBuitenSubthema: { reden: "zorg en begeleiding" } }], scoring),
    opties
  );
  assert.ok(!met.voorstel.geschrapt.includes("zorg"));
  assert.deepEqual(met.buitenBeoordeling, ["zorg"]);
  // Een variant die de bevroren maatregel vervangt, is ook bevroren.
  const variant = berekenSubthema(
    kader,
    dossier(
      [
        { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
        { ...zorg, doelBuitenSubthema: { reden: "zorg en begeleiding" } },
        { id: "zorg-goedkoop", onderdeelHuidigBeleid: false, kosten: { waarde: -1500 }, vervangt: "zorg" },
      ],
      [...scoring, maatregel("zorg-goedkoop", 0)]
    ),
    opties
  );
  assert.ok(!variant.voorstel.geschrapt.includes("zorg"));
  assert.ok(!variant.voorstel.toegevoegd.includes("zorg-goedkoop"));
});

test("v1.11: een geschrapte regeling met afbouw telt in 2030 en 2035 nog voor het deel dat niet is afgebouwd", () => {
  const scoring = [maatregel("a", 0), maatregel("aftrek", -10)];
  const regeling = (extra = {}): DossierMaatregel[] => [
    { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
    { id: "aftrek", onderdeelHuidigBeleid: true, kosten: gratis, ...extra },
  ];
  const direct = berekenSubthema(kader, dossier(regeling(), scoring), opties);
  const afbouw = berekenSubthema(kader, dossier(regeling({ afbouw: { reden: "hypotheek" } }), scoring), opties);
  assert.ok(direct.voorstel.geschrapt.includes("aftrek"));
  assert.deepEqual(direct.voorstel.afgebouwd, []);
  assert.ok(afbouw.voorstel.geschrapt.includes("aftrek"));
  assert.deepEqual(afbouw.voorstel.afgebouwd, [{ id: "aftrek", jaren: 10 }]);
  // 10 jaar vanaf 2026: 40% afgebouwd in 2030 en 90% in 2035, gemiddeld 65% van de winst.
  const verhouding = afbouw.verschil.p50 / direct.verschil.p50;
  assert.ok(verhouding > 0.6 && verhouding < 0.7, `verhouding ${verhouding}`);
  const lang = berekenSubthema(kader, dossier(regeling({ afbouw: { reden: "wet", jaren: 30 } }), scoring), opties);
  assert.ok(lang.verschil.p50 < afbouw.verschil.p50);
  assert.throws(() => berekenSubthema(kader, dossier(regeling({ afbouw: { reden: "x", jaren: 0 } }), scoring), opties));
});

test("uitsplitsing: zonder neveneffecten en kosten blijft alleen het deel uit de meetcijfers over", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "b", onderdeelHuidigBeleid: false, kosten: { waarde: -400 } },
    ],
    [maatregel("a", 0), maatregel("b", 0, { neveneffecten: [{ uitkomstdoel: "D5", score: 1 }] })]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.deepEqual(r.voorstel.toegevoegd, ["b"]);
  const u = uitsplitsing(kader, d, r.voorstel.maatregelIds, opties);
  assert.ok(Math.abs(u.meetcijfers) < 0.5, `meetcijfers ${u.meetcijfers}`);
  assert.ok(u.kosten > 0 && u.bijeffecten > 0);
  assert.ok(Math.abs(u.meetcijfers + u.kosten + u.bijeffecten - u.totaal) < 1e-9);
});

test("H11.56: stap 1 bijeffect is een klein effect, stap 2 een groot effect", () => {
  assert.equal(bijeffectPunten(1), 2);
  assert.equal(bijeffectPunten(-2), -10);
  assert.equal(bijeffectPunten(1.5), 6);
  assert.equal(bijeffectPunten(0), 0);
});

test("H11.56: bijeffectPunten is begrensd op stap 2", () => {
  assert.equal(bijeffectPunten(3), 10);
  assert.equal(bijeffectPunten(-5), -10);
});

test("H11.56: neveneffect +1 weegt gemiddeld even zwaar als een klein effect op één subdoel", () => {
  const ms: DossierMaatregel[] = [
    { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
    { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
  ];
  const klein = dossier(ms, [maatregel("a", 0), maatregel("b", 0, { effecten: [{ subdoel: "aanbod", soort: "indicatief", klasse: "klein", richting: "positief" }] })]);
  const neven = dossier(ms, [maatregel("a", 0), maatregel("b", 0, { effecten: [], neveneffecten: [{ uitkomstdoel: "D5", score: 1 }] })]);
  const o = { iteraties: 3000, gevoeligheid: false, controle: false };
  const a = berekenSubthema(kader, klein, o).achterstand.p50;
  const b = berekenSubthema(kader, neven, o).achterstand.p50;
  // v1.13: achterstand als som; mediaan van U(0,4) is ongeveer 2 punten op de meetlat van één doel.
  assert.ok(Math.abs(a - 2) < 0.3, `klein ${a}`);
  assert.ok(Math.abs(b - 2) < 0.3, `neven ${b}`);
});

test("v1.12: zeer groot is 20% van de schaal", () => {
  assert.equal(INDICATIEF_KLASSE["zeer-groot"], 0.2);
});

test("H11.57: een ? met klasse is gemiddeld nul, maar niet vast nul", () => {
  const ms: DossierMaatregel[] = [
    { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
    { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
  ];
  const d = dossier(ms, [maatregel("a", 0), maatregel("b", 0, { effecten: [{ subdoel: "aanbod", soort: "indicatief", klasse: "groot", richting: "?" }] })]);
  const r = berekenSubthema(kader, d, { iteraties: 2000, gevoeligheid: false, controle: false });
  const metB = r.kandidaten.find((k) => k.maatregelIds.includes("b"))!;
  // Verwacht ongeveer 0, voorzichtig (P20) negatief: onzekerheid telt mee, een vaste nul zou 0 en 0 geven.
  assert.ok(Math.abs(metB.verwacht) < 0.5, `verwacht ${metB.verwacht}`);
  assert.ok(metB.voorzichtig < -0.5, `voorzichtig ${metB.voorzichtig}`);
  assert.deepEqual(r.voorstel.toegevoegd, []);
});

test("H11.58: brede kostenband wordt in log-ruimte getrokken met de waarde als mediaan", () => {
  const rng = maakRng(1);
  const breed = Array.from({ length: 4000 }, () => trekKosten({ waarde: 100, laag: 25, hoog: 400 }, rng()));
  assert.ok(Math.abs(mediaan(breed) - 100) < 8, `mediaan ${mediaan(breed)}`);
  const besparing = Array.from({ length: 4000 }, () => trekKosten({ waarde: -100, laag: -400, hoog: -25 }, rng()));
  assert.ok(Math.abs(mediaan(besparing) + 100) < 8, `mediaan ${mediaan(besparing)}`);
  assert.ok(breed.every((x) => x >= 25 - 1e-9 && x <= 400 + 1e-9));
});

test("v1.13: duiding op de voorzichtige achterstand, geen bij een niet geslaagde controle", () => {
  assert.equal(duidingVan(null), "geen");
  assert.equal(duidingVan(-1), "geen");
  assert.equal(duidingVan(5), "klein");
  assert.equal(duidingVan(10), "beperkt");
  assert.equal(duidingVan(0), "geen");
  assert.equal(duidingVan(24.9), "beperkt");
  assert.equal(duidingVan(25), "duidelijk");
  assert.equal(duidingVan(34), "duidelijk");
  assert.equal(duidingVan(50), "veel");
});

test("v1.13: een groot effect op één subdoel is ongeveer 10 punten achterstand, los van het aantal onderdelen", () => {
  const ms: DossierMaatregel[] = [
    { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
    { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
  ];
  const d = dossier(ms, [maatregel("a", 0), maatregel("b", 0, { effecten: [{ subdoel: "aanbod", soort: "indicatief", klasse: "groot", richting: "positief" }] })]);
  const r = berekenSubthema(kader, d, { iteraties: 3000, gevoeligheid: false });
  assert.equal(r.maat, "som");
  assert.equal(r.onderdelen, 3);
  assert.ok(Math.abs(r.achterstand.p50 - 10) < 1.5, `achterstand ${r.achterstand.p50}`);
  assert.notEqual(r.duiding, "geen");
});

test("v1.14: een maatregel die hoger recht verplicht, blijft staan, ook als hij hier alleen kost", () => {
  const eu = { id: "eu", onderdeelHuidigBeleid: true, kosten: { waarde: 500 } };
  const scoring = [maatregel("a", 0), maatregel("eu", 0)];
  const a = { id: "a", onderdeelHuidigBeleid: true, kosten: gratis };
  assert.ok(berekenSubthema(kader, dossier([a, eu], scoring), opties).voorstel.geschrapt.includes("eu"));
  const met = berekenSubthema(kader, dossier([a, { ...eu, verplichtDoor: { reden: "omzetting EU-richtlijn" } }], scoring), opties);
  assert.ok(!met.voorstel.geschrapt.includes("eu"));
  assert.ok(met.waarschuwingen.some((w) => w.includes("hoger recht")));
});

test("v1.14: een besparing die afhangt van een geschrapte maatregel telt niet mee (H11.60)", () => {
  const scoring = [maatregel("a", 0), maatregel("opvang", 0), maatregel("hf", 0)];
  const ms = (afh: boolean): DossierMaatregel[] => [
    { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
    { id: "opvang", onderdeelHuidigBeleid: true, kosten: { waarde: 400 } },
    {
      id: "hf",
      onderdeelHuidigBeleid: false,
      kosten: { waarde: -50 },
      ...(afh ? { kostenAfhankelijkVan: { id: "opvang", mlnPerJaar: -60, reden: "minder opvanggebruik" } } : {}),
    },
  ];
  const zonder = berekenSubthema(kader, dossier(ms(false), scoring), opties);
  assert.ok(zonder.voorstel.geschrapt.includes("opvang") && zonder.voorstel.toegevoegd.includes("hf"));
  const met = berekenSubthema(kader, dossier(ms(true), scoring), opties);
  assert.ok(met.voorstel.geschrapt.includes("opvang"));
  assert.ok(!met.voorstel.toegevoegd.includes("hf"), "zonder opvang kost hf netto 10 en levert niets op");
});

test("v1.14: een pakket met een variant naast de vervangen huidige maatregel rekent met de variant", () => {
  const ms: DossierMaatregel[] = [
    { id: "aftrek", onderdeelHuidigBeleid: true, kosten: gratis },
    { id: "aftrek-laag", onderdeelHuidigBeleid: false, kosten: gratis, vervangt: "aftrek" },
  ];
  const scoring = [
    maatregel("aftrek", 0),
    maatregel("aftrek-laag", 0, { conflicteertMet: ["aftrek"], effecten: [{ subdoel: "aanbod", soort: "indicatief", klasse: "groot", richting: "positief" }] }),
  ];
  const d = { ...dossier(ms, scoring), pakketten: [{ id: "p", maatregelIds: ["aftrek", "aftrek-laag"] }] };
  const r = berekenSubthema(kader, d, opties);
  assert.ok(r.kandidaten.some((k) => k.maatregelIds.length === 1 && k.maatregelIds[0] === "aftrek-laag"));
  assert.deepEqual(r.voorstel.toegevoegd, ["aftrek-laag"]);
});

test("v1.16: marge per maatregel; een kleine winst staat op het randje, een grote niet", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "groot", onderdeelHuidigBeleid: false, kosten: gratis },
      { id: "klein", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [maatregel("a", 0), maatregel("groot", 20), maatregel("klein", 0, { neveneffecten: [{ uitkomstdoel: "D5", score: 0.5 }] })]
  );
  const r = berekenSubthema(kader, d, opties);
  assert.deepEqual([...r.voorstel.toegevoegd].sort(), ["groot", "klein"]);
  const m = new Map(marges(kader, d, r.voorstel, opties).map((x) => [x.id, x]));
  assert.ok(m.get("groot")!.marge! > MARGE_RANDJE && !m.get("groot")!.randje);
  assert.ok(m.get("klein")!.marge! > 0 && m.get("klein")!.marge! < MARGE_RANDJE && m.get("klein")!.randje);
});

test("v1.16: variant begrensd telt het deel voorbij de schaal niet, zonder bijeffecten laat ze weg", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis },
      { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [maatregel("a", 0), maatregel("b", 80, { neveneffecten: [{ uitkomstdoel: "D5", score: 2 }] })]
  );
  const r = berekenSubthema(kader, d, opties);
  const v = varianten(kader, d, r.voorstel.maatregelIds, opties);
  assert.ok(v.begrensd.achterstand.p50 < r.achterstand.p50 - 5, `begrensd ${v.begrensd.achterstand.p50} tegen ${r.achterstand.p50}`);
  assert.ok(v.zonderBijeffecten.achterstand.p50 < r.achterstand.p50 - 5);
});

test("v1.17: controle en marges vinden het voorstel terug als een bevroren regeling door een variant wordt vervangen", () => {
  const d = dossier(
    [
      { id: "a", onderdeelHuidigBeleid: true, kosten: gratis, doelBuitenSubthema: { reden: "elders" } },
      { id: "v", onderdeelHuidigBeleid: false, kosten: gratis, vervangt: "a" },
      { id: "b", onderdeelHuidigBeleid: false, kosten: gratis },
    ],
    [maatregel("a", 0), maatregel("v", 0), maatregel("b", 20)]
  );
  const r = berekenSubthema(kader, d, { iteraties: 300 });
  assert.deepEqual(r.voorstel.toegevoegd, ["b"]);
  assert.ok(r.controle !== null, "controle gevonden");
  assert.ok(r.verschilAantoonbaar);
  const m = marges(kader, d, r.voorstel, opties).find((x) => x.id === "b");
  assert.ok(m && m.marge !== null && m.marge > 0, `marge ${m?.marge}`);
});
