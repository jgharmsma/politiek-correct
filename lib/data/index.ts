import { Thema } from "./types";
import { woningbeleid } from "./themas/woningbeleid";

// Proefanalyses van v0.1 (handmatig, niet volgens methodiek v1.1). Alleen nog als archief bereikbaar.
const ARCHIEF_THEMAS: Thema[] = [woningbeleid];

export type ThemaOnderzoeksstatus = "nog-niet-geanalyseerd" | "in-onderzoek" | "gepubliceerd";

export interface HomepageThema {
  slug: string;
  naam: string;
  subthemas: string[];
  status: ThemaOnderzoeksstatus;
  // Link naar de v0.1-proefversie, zolang die nog niet vervangen is.
  archiefSlug?: string;
  // Gepubliceerde themapagina (methodiek v1.1 en later).
  pagina?: string;
}

// De 14 thema's uit docs/methodiek.md hoofdstuk 3. Status volgt onderzoek/<thema>/.
const THEMAS: HomepageThema[] = [
  { slug: "wonen", naam: "Wonen", status: "gepubliceerd", pagina: "/thema/wonen", subthemas: ["Betaalbaarheid huur", "Woningbouw en aanbod", "Koopmarkt en starters", "Verduurzaming", "Dakloosheid en sociale huur"] },
  { slug: "bestaanszekerheid", naam: "Bestaanszekerheid en sociale zekerheid", status: "in-onderzoek", pagina: "/thema/bestaanszekerheid/minimuminkomen-armoede", subthemas: ["Minimuminkomen en armoede", "Toeslagen", "Schulden", "Arbeidsongeschiktheid", "AOW en ouderen"] },
  { slug: "economie", naam: "Economie, werk en belastingen", status: "nog-niet-geanalyseerd", subthemas: ["Belastingen en lastendruk", "Arbeidsmarkt en flexwerk", "Ondernemerschap en regeldruk", "Pensioenen", "Concurrentiepositie"] },
  { slug: "zorg", naam: "Zorg", status: "nog-niet-geanalyseerd", subthemas: ["Toegankelijkheid en wachttijden", "Kosten en eigen risico", "Ggz", "Ouderenzorg", "Preventie"] },
  { slug: "onderwijs", naam: "Onderwijs, cultuur en media", status: "nog-niet-geanalyseerd", subthemas: ["Kansengelijkheid", "Lerarentekort", "Basisvaardigheden", "Onderwijsvrijheid", "Mbo en hoger onderwijs", "Cultuur en publieke omroep"] },
  { slug: "jeugd-gezin", naam: "Jeugd en gezin", status: "nog-niet-geanalyseerd", subthemas: ["Jeugdzorg", "Kinderopvang", "Kindregelingen", "Armoede onder kinderen"] },
  { slug: "klimaat-energie", naam: "Klimaat en energie", status: "nog-niet-geanalyseerd", subthemas: ["Energietransitie", "Netcongestie", "CO2-reductie", "Klimaatadaptatie", "Energierekening"] },
  { slug: "landbouw-natuur", naam: "Landbouw, stikstof en natuur", status: "nog-niet-geanalyseerd", subthemas: ["Stikstof en vergunningen", "Toekomst van boeren", "Natuurherstel", "Water en bodem"] },
  { slug: "mobiliteit", naam: "Mobiliteit en infrastructuur", status: "nog-niet-geanalyseerd", subthemas: ["Openbaar vervoer", "Wegen en files", "Bereikbaarheid regio", "Onderhoud infrastructuur"] },
  { slug: "veiligheid", naam: "Veiligheid en justitie", status: "nog-niet-geanalyseerd", subthemas: ["Criminaliteit en ondermijning", "Politiecapaciteit", "Rechtspraak en straffen", "Cyberveiligheid"] },
  { slug: "migratie", naam: "Migratie en integratie", status: "nog-niet-geanalyseerd", subthemas: ["Asiel en opvang", "Arbeidsmigratie", "Inburgering en samenleven", "Terugkeer"] },
  { slug: "europa-defensie", naam: "Europa, defensie en buitenland", status: "nog-niet-geanalyseerd", subthemas: ["Defensie", "EU-bevoegdheden", "EU-afdracht en baten", "Handel", "Ontwikkelingssamenwerking"] },
  { slug: "digitalisering", naam: "Digitalisering en privacy", status: "nog-niet-geanalyseerd", subthemas: ["Digitale overheid", "Privacy en datagebruik", "AI en algoritmes", "Digitale weerbaarheid"] },
  { slug: "democratie", naam: "Democratie, bestuur en rechtsstaat", status: "nog-niet-geanalyseerd", subthemas: ["Vertrouwen en uitvoering", "Omvang en doelmatigheid overheid", "Decentralisatie", "Grondrechten en discriminatie", "Herstel toeslagenaffaire", "Transparantie en lobby"] },
];

/** Archiefversie (v0.1) van een thema, of undefined. */
export function getThema(slug: string): Thema | undefined {
  return ARCHIEF_THEMAS.find((t) => t.slug === slug);
}

export function getHomepageThemas(): HomepageThema[] {
  return THEMAS;
}
