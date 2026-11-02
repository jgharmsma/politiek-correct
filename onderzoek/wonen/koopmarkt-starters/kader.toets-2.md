# Subthema koopmarkt-starters, nieuwe versie, ronde 2

Toetser: pc-toetser (Finn). Datum: 2026-11-02.
Toetskader: `docs/methodiek.md` v1.6, `docs/bronarchitectuur.md`, `onderzoek/README.md` en `.claude/agents/pc-toetser.md`.

## Oordeel: **goedgekeurd**

Het enige blokkerende punt uit `kader.toets.md` is opgelost. De aangepaste omschrijving stelt een eerste eigen woning niet langer als voorwaarde en onderscheidt de fiscale doelgroep van de koopstarters in het Kadasteronderzoek. De wijziging introduceert, gelezen met de voorwaarden in hetzelfde subdoel, geen nieuwe feitelijke of methodische fout.

Dit is een gerichte hersteltoets. De inhoudelijke controles uit ronde 1 blijven van toepassing op de ongewijzigde onderdelen. De niet-blokkerende verbeterpunten uit dat rapport blijven staan.

## Blokkerende punten

Geen.

## Gecontroleerde wijziging en claims

`git log -2 -p -- onderzoek/wonen/koopmarkt-starters/kader-subthema.json` toont de herstelcommit `f5fdb15628f76ea20f23a1b4e7ed4986adfd54af`. Vergelijking met de vastgelegde ronde 1 (`a6e9ddf1dee659c7cb8b269f8420c9e1a0958ea2`) bevestigt dat alleen `subdoelen[id=startersvrijstelling].omschrijving` is veranderd. `bronnen-kader.json` en `kader-subthema.md` zijn sindsdien ongewijzigd. Alle claims in de nieuwe omschrijving zijn gecontroleerd, samen met hun aansluiting op de bestaande voorwaarden.

| Claim of aansluiting | Resultaat |
|---|---|
| Geen eerste aankoop vereist | Bevestigd: WON-1124 behandelt eerdere woningeigenaren uitdrukkelijk als mogelijke gerechtigden. |
| Vrijstelling niet eerder gebruikt | Bevestigd door voorwaarde 3 van WON-1124. Eerder bezit is een andere toets dan eerder gebruik. |
| Koper jonger dan 35 | Bevestigd. Het bestaande aanvullende citaat vermeldt ook meerderjarigheid en toetsing bij verkrijging. |
| Zelf gaan bewonen | Bevestigd door voorwaarde 1. Het bestaande citaat specificeert bewoning voor langere tijd. |
| Woningwaardegrens | Bevestigd: maximaal 555.000 euro in 2026, inclusief het grensbedrag. De bestaande waarde en broncitaten zijn correct. |
| Kadaster: eerste aankoop | Bevestigd in WON-1121, paragraaf 2.1. Het onderzoek sluit combi-starters uit; die beperking blijft in het kader vermeld. |
| Fiscale doelgroep verschilt van de Kadasterpopulatie | Volgt uit bovenstaande definities. Er is geen nieuwe groepsgrootte of effectraming aan verbonden. |
| Aansluiting op het kader | Rol blijft context, zonder richting, schaal of nieuwe scorebijdrage. Het onderscheid verandert geen meetpopulatie of groepsindeling. |

De twee primaire bronnen zijn in deze toets opnieuw geopend: [WON-1124, Belastingdienst, voorwaarden en eerdere koopwoning](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/woning/overdrachtsbelasting/startersvrijstelling/startersvrijstelling) en [WON-1121, Kadaster, paragraaf 2.1 op pagina 4](https://www.kadaster.nl/documents/d/kadaster.nl/starters-op-de-koopwoningmarkt-2020-2025).

## Verbeterpunten, niet blokkerend

1. Maak bij afzonderlijke publicatie van de omschrijving de samenvatting preciezer: meerderjarig en jonger dan 35 bij verkrijging, langdurige zelfbewoning en ten hoogste de waardegrens. De volledige voorwaarden staan al correct in hetzelfde JSON-subdoel. De verkorte formulering levert daarin geen nieuwe doelgroepdefinitie op. Dit is tekstuele verduidelijking, geen resterende blokkade volgens H7 stap 5.

## Technische controle en afbakening

- Bronnencheck opnieuw uitgevoerd: `env TSX_DISABLE_CACHE=1 TMPDIR=/data/jgharmsma/specialist-runner/worktrees/task_4ca453dee9/dev/onderzoek/wonen/koopmarkt-starters node --import tsx scripts/bronnencheck.ts wonen onderzoek/wonen/koopmarkt-starters/kader-subthema.json`. Uitkomst: **55 verwijzingen, 55 ok, alle foutcategorieën 0, niet leesbaar 0, exit 0**.
- Gerichte structurele vergelijking van de JSON met ronde 1 bevestigt uitsluitend de gewijzigde omschrijving. De eindcontrole met `HEAD` bevestigt uitsluitend de statuswijziging door deze toets, geldige JSON en wijzigingen binnen de opgegeven twee bestanden.
- Alleen de status in `kader-subthema.json` is op `goedgekeurd` gezet. Dit rapport keurt het losse subthemakader goed; het canonieke themakader is niet gewijzigd. Een applicatiebuild is niet relevant voor deze rapport- en statuswijziging.
- Volgens de expliciete sandboxinstructie zijn geen git-schrijfacties uitgevoerd. De runner legt de wijzigingen vast.

## Verslag aan de hoofdagent

Oordeel: goedgekeurd, subthema koopmarkt-starters, nieuwe versie, ronde 2.
Blokkerende punten: geen.
