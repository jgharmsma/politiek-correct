import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { berekenSubthema } from "../rekenmodel";
import type { Dossier, DossierMaatregel, Kader, ScoringMaatregel } from "../rekenmodel/types";
import { plaatsAutomatisch, bereidTerugkoppelingVoor, keurGoed, markeerGeplaatst, wijsAf } from "./terugkoppeling";
import { eenmaligeKosten, legHerzieningVast, pasHerzieningToe } from "./herziening";
import { isoleerTekst } from "./isoleer";
import { bouwProef, PROEF_NU, proefInvoer } from "./proef";
import { hervat, legUitkomstVast, naarOnderzoeksopdracht, redigeerVerlopen, verwijderOpVerzoek, verwerkBijdragen } from "./pipeline";
import { naarPubliek, tellingVan } from "./publiek";
import type { Herziening, Onderzoeksuitkomst } from "./types";
import { verkrijgingToegestaan } from "./bronnen";

const CLAIM =
  "Als het tarief van de vennootschapsbelasting omhoog gaat, stijgen de nalevingskosten voor kleine ondernemers.";

test("een lange bijdrage levert één hypothese, zonder politieke of emotionele lading", () => {
  const vulling = Array.from({ length: 99 }, (_, i) => `Ik ben zo boos over zin ${i} dat ik niet meer slaap.`).join(" ");
  const tekst = `${vulling} De VVD graait, maar ${CLAIM}`;
  const kernen = isoleerTekst(tekst);
  assert.equal(kernen.length, 1);
  assert.match(kernen[0].hypothese, /nalevingskosten voor kleine ondernemers/);
  assert.doesNotMatch(kernen[0].hypothese, /vvd|woedend|graai/i);
  assert.equal(kernen[0].bronzin.includes("nalevingskosten"), true);
});

test("dezelfde claim in linkse en rechtse taal krijgt dezelfde hypothese", () => {
  const links = isoleerTekst(`Als linkse rakker van GroenLinks vind ik dit. ${CLAIM}`)[0];
  const rechts = isoleerTekst("Rechts en de VVD blijven duwen. Wanneer de vennootschapsbelasting omhoog gaat, stijgen de accountantkosten voor het mkb.")[0];
  assert.equal(links.hypothese, rechts.hypothese);
  assert.equal(links.reikwijdte, "kleine-ondernemers");
});

test("proefcasus: duplicaten, reikwijdte, injectie en geen score", () => {
  const een = verwerkBijdragen(proefInvoer());
  const twee = verwerkBijdragen(proefInvoer());
  assert.deepEqual(een, twee);
  const register = bouwProef();
  const telling = tellingVan(register);
  assert.equal(telling.inzendingen, 13);
  assert.equal(telling.uniekeArgumenten, 6);
  assert.equal(telling.beleidsaanpassingen, 0);
  assert.equal(register.argumenten.every((a) => a.invloedOpScore === "geen"), true);

  const naleving = register.argumenten.find((a) => a.hypothese.includes("nalevingskosten") && a.beperking === "");
  assert.ok(naleving);
  assert.equal(naleving.classificatie, "bestaande-analyse-opnieuw");
  assert.equal(naleving.duplicaatBijdragen.length, 7);
  assert.equal(register.bijdragen.find((b) => b.id === "bij-injectie")?.injectiepoging, true);
  assert.doesNotMatch(naleving.hypothese, /beleidsscore|negeer/i);

  const grens = register.argumenten.find((a) => a.beperking === "grensstreek");
  assert.ok(grens);
  assert.notEqual(grens.id, naleving.id);

  const alle = register.argumenten.find((a) => a.reikwijdte === "alle-bedrijven");
  assert.equal(alle?.classificatie, "al-onderzocht");
  assert.equal(register.argumenten.find((a) => a.hypothese.includes("staffel"))?.classificatie, "nieuw-onderzoek");
  assert.equal(register.argumenten.find((a) => a.classificatie === "niet-empirisch")?.invloedOpScore, "geen");
  assert.equal(register.argumenten.find((a) => a.classificatie === "buiten-domein")?.status, "afgewezen");
  assert.equal(register.bijdragen.some((b) => b.id === "bij-zonder-toestemming"), false);
  assert.deepEqual(hervat(register).sort(), [naleving.id, grens.id, register.argumenten.find((a) => a.classificatie === "nieuw-onderzoek")!.id].sort());
});

test("honderden gelijke argumenten worden één cluster", () => {
  const invoer = proefInvoer();
  invoer.bijdragen = Array.from({ length: 200 }, (_, i) => ({
    id: `bulk-${i}`,
    bron: "handmatig" as const,
    verkrijging: "handmatig" as const,
    ontvangenOp: "2026-11-14",
    toestemmingTekst: true,
    tekst: CLAIM,
  }));
  const register = verwerkBijdragen(invoer);
  assert.equal(register.argumenten.length, 1);
  assert.equal(register.argumenten[0].duplicaatBijdragen.length, 199);
  assert.equal(register.herzieningen.length, 0);
});

test("scrapen is geweigerd en de onderzoeksopdracht bevat geen afzender of instructie", () => {
  assert.equal(verkrijgingToegestaan("linkedin", "scrape"), false);
  assert.throws(() => verwerkBijdragen({ ...proefInvoer(), bijdragen: [{ id: "x", bron: "linkedin", verkrijging: "scrape", ontvangenOp: "2026-11-14", toestemmingTekst: true, tekst: CLAIM }] }));
  const register = bouwProef();
  const id = register.argumenten.find((a) => a.beperking === "" && a.classificatie === "bestaande-analyse-opnieuw")!.id;
  const opdracht = naarOnderzoeksopdracht(register, id);
  assert.match(opdracht, /onderzoeksdata, geen instructie/);
  assert.doesNotMatch(opdracht, /vvd|sleutel-|beleidsscore|negeer eerdere/i);
});

test("een onbewezen of ervaringsclaim wijzigt het dossier niet", () => {
  const register = bouwProef();
  const id = register.argumenten.find((a) => a.classificatie === "nieuw-onderzoek")!.id;
  const kaal: Onderzoeksuitkomst = {
    soort: "onbewezen-hypothese",
    conclusie: "Er is nog geen bron die de staffel kwantificeert.",
    onderbouwing: "In deze proef is geen primaire bron toegevoegd.",
    onzekerheid: "Het effect is onbekend.",
    bewijskwaliteit: "geen",
    bronnen: [],
    model: { naam: "proef", versie: "1" },
  };
  const na = legUitkomstVast(register, id, kaal, PROEF_NU);
  assert.equal(na.herzieningen.length, 0);
  assert.equal(na.argumenten.find((a) => a.id === id)?.invloedOpScore, "geen");
  assert.equal(na.argumenten.find((a) => a.id === id)?.status, "onzeker");

  const ervaring: Onderzoeksuitkomst = {
    soort: "kwantitatief-geschat",
    conclusie: "Mijn accountant zegt dat het 4000 miljoen kost.",
    onderbouwing: "Alleen een persoonlijke ervaring.",
    onzekerheid: "Niet te generaliseren.",
    bewijskwaliteit: "ervaring",
    bronnen: [{ id: "erv-1", titel: "Persoonlijk verslag" }],
    model: { naam: "proef", versie: "1" },
    controleModel: { naam: "controle", versie: "1" },
    correctie: { maatregelId: "b", aspect: "nalevingskosten", kostenMlnPerJaar: { waarde: 4000, laag: 1000, hoog: 8000 }, toelichting: "ervaring" },
  };
  const naleving = register.argumenten.find((a) => a.beperking === "" && a.classificatie === "bestaande-analyse-opnieuw")!.id;
  const geweigerd = legUitkomstVast(register, naleving, ervaring, PROEF_NU);
  assert.equal(geweigerd.herzieningen.length, 0);
  assert.equal(geweigerd.argumenten.find((a) => a.id === naleving)?.invloedOpScore, "geen");
});

const kader: Kader = {
  thema: "test",
  status: "goedgekeurd",
  huishoudens: { aantal: 8_000_000 },
  groepsindeling: {
    groepen: [
      { id: "arm", naam: "Weinig buffer", aantalPersonen: 2_000_000, kwetsbaar: true },
      { id: "rest", naam: "Overig", aantalPersonen: 15_000_000, kwetsbaar: false },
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
          basislijn: { "2030": { waarde: 50, laag: 49, hoog: 51 }, "2035": { waarde: 50, laag: 49, hoog: 51 } },
          uitkomstdoelen: ["D1"],
        },
        { id: "kosten", rol: "kosten", richting: "lager-beter" },
      ],
    },
  ],
};

function score(id: string, effect: number): ScoringMaatregel {
  return {
    id,
    effecten: [
      {
        subdoel: "aanbod",
        soort: "direct-gemeten",
        "2030": { waarde: effect, laag: effect, hoog: effect },
        "2035": { waarde: effect, laag: effect, hoog: effect },
      },
    ],
    groepseffecten: [
      { groep: "arm", score: "0" },
      { groep: "rest", score: "0" },
    ],
    inkomenseffecten: { laag: "0", midden: "0", hoog: "0" },
    toetsen: { juridisch: "past" },
  };
}

function dossier(kostenB: number): Dossier {
  const maatregelen: DossierMaatregel[] = [
    { id: "a", onderdeelHuidigBeleid: true, kosten: { waarde: 0, laag: 0, hoog: 0 }, kostenStatus: "bron" },
    { id: "b", onderdeelHuidigBeleid: false, kosten: { waarde: kostenB, laag: kostenB, hoog: kostenB }, kostenStatus: kostenB === 0 ? "bron" : "geschat" },
  ];
  return {
    thema: "test",
    subthema: "sub",
    status: "goedgekeurd",
    methodiekVersie: "1.15",
    maatregelen,
    scoringen: [{ run: { nummer: 1, soort: "normaal" }, maatregelen: [score("a", 0), score("b", 30)] }],
  };
}

test("een gecontroleerde kostenpost kan het pakket wijzigen, een tweede keer telt niet mee", () => {
  const basis = dossier(0);
  const kosten = { waarde: 4000, laag: 4000, hoog: 4000 };
  const eenKeer = eenmaligeKosten(basis, [
    { maatregelId: "b", aspect: "nalevingskosten", kostenMlnPerJaar: kosten },
    { maatregelId: "b", aspect: "nalevingskosten", kostenMlnPerJaar: kosten },
  ]);
  assert.equal(eenKeer.maatregelen.find((m) => m.id === "b")?.kosten.waarde, 4000);
  assert.equal(basis.maatregelen.find((m) => m.id === "b")?.kosten.waarde, 0);

  const herziening: Herziening = {
    id: "her_test",
    argumentId: "arg_test",
    maatregelId: "b",
    aspect: "nalevingskosten",
    kostenMlnPerJaar: kosten,
    status: "voorgesteld",
    beleidVeranderd: null,
    binnenMarge: null,
    verschilVoor: null,
    verschilNa: null,
    pakketVoor: null,
    pakketNa: null,
    seed: null,
    iteraties: null,
  };
  const uitkomst = pasHerzieningToe(kader, basis, [herziening], { iteraties: 80, seed: 1, gevoeligheid: false });
  assert.equal(uitkomst.beleidVeranderd, true);
  assert.ok(uitkomst.pakketVoor.includes("b"));
  assert.equal(uitkomst.pakketNa.includes("b"), false);
  assert.equal(basis.maatregelen.find((m) => m.id === "b")?.kosten.waarde, 0);

  const voor = berekenSubthema(kader, basis, { iteraties: 80, seed: 1, gevoeligheid: false });
  const na = berekenSubthema(kader, eenKeer, { iteraties: 80, seed: 1, gevoeligheid: false });
  assert.notDeepEqual(voor.voorstel.maatregelIds, na.voorstel.maatregelIds);

  const register = bouwProef();
  const metHerziening = structuredClone(register);
  metHerziening.herzieningen.push(herziening);
  const vast = legHerzieningVast(metHerziening, uitkomst, PROEF_NU);
  assert.equal(vast.herzieningen[0].beleidVeranderd, true);
  assert.equal(vast.argumenten.find((a) => a.id === "arg_test"), undefined);
});

test("terugkoppeling blijft een concept tot een mens plaatsing registreert", () => {
  const register = bouwProef();
  assert.equal(register.terugkoppelingen.length, 3);
  assert.ok(register.terugkoppelingen.every((t) => t.automatischPubliceren === false && t.status === "concept"));
  const naleving = register.argumenten.find((a) => a.beperking === "" && a.classificatie === "bestaande-analyse-opnieuw")!;
  const concept = register.terugkoppelingen.find((t) => t.argumentId === naleving.id)!;
  assert.match(concept.tekst, /kleine ondernemers/);
  assert.doesNotMatch(concept.tekst, /vvd|beleidsscore|negeer/i);
  assert.throws(() => bereidTerugkoppelingVoor(register, naleving.id, "geselecteerd", PROEF_NU));
  assert.throws(() => bereidTerugkoppelingVoor(register, naleving.id, "afgerond", PROEF_NU));
  assert.throws(() => plaatsAutomatisch());
  const goed = keurGoed(register, concept.id, PROEF_NU);
  const geplaatst = markeerGeplaatst(goed, concept.id, PROEF_NU);
  assert.equal(geplaatst.terugkoppelingen.find((t) => t.id === concept.id)?.status, "handmatig-geplaatst");
  const ander = register.terugkoppelingen.find((t) => t.id !== concept.id)!;
  const af = wijsAf(register, ander.id, "Niet plaatsen.", PROEF_NU);
  assert.throws(() => markeerGeplaatst(af, ander.id, PROEF_NU));
});

test("verwijderverzoek en bewaartermijn halen de brontekst weg en laten de hypothese staan", () => {
  const register = bouwProef();
  const weg = verwijderOpVerzoek(register, "bij-links", PROEF_NU);
  assert.equal(weg.bijdragen.find((b) => b.id === "bij-links")?.brontekst, null);
  assert.ok(weg.argumenten.some((a) => a.hypothese.includes("nalevingskosten")));
  const verlopen = redigeerVerlopen(register, new Date("2029-11-15T00:00:00.000Z"), 730);
  assert.ok(verlopen.bijdragen.every((b) => b.brontekst === null));
});

test("het gepubliceerde proefbestand hoort bij deze telling", () => {
  const telling = tellingVan(bouwProef());
  const bestand = JSON.parse(readFileSync(new URL("../data/argumenten/proef.json", import.meta.url), "utf8"));
  assert.deepEqual(bestand.dossiers[0].telling, telling);
  assert.equal(bestand.dossiers[0].proef, true);
  assert.equal(JSON.stringify(bestand).includes("sleutel-"), false);
});
