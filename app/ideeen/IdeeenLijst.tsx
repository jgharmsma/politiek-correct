"use client";

import { useMemo, useState } from "react";

export type PubliekIdee = {
  id: string;
  datum: string | null;
  thema: string | null;
  subthema: string | null;
  instrument: string | null;
  probleem: string | null;
  soort: string | null;
  herkomst: string | null;
  status: string | null;
  reden: string | null;
  inzending?: string | null;
};

export type InzendStatus = { status: string; idee: string | null; reden: string | null; ontvangen: string };

const HERKOMST: Record<string, string> = {
  wetenschap: "Wetenschap",
  student: "Student",
  opinie: "Opiniestuk",
  denktank: "Denktank",
  partijbureau: "Wetenschappelijk bureau van een partij",
  uitvoerder: "Uitvoeringsorganisatie",
  belangenorganisatie: "Belangenorganisatie",
  burger: "Burger",
  buitenland: "Buitenland",
  journalistiek: "Journalistiek",
  ai: "Bedacht door de AI",
};

const STATUS: Record<string, string> = {
  nieuw: "Wacht op doorrekening",
  "in-inventaris": "Meegenomen in de doorrekening",
  afgewezen: "Niet opgenomen",
};

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex text-xs font-semibold px-2 py-0.5 rounded-full"
      style={{ color: "var(--muted)", background: "var(--background)", border: "1px solid var(--card-border)" }}
    >
      {children}
    </span>
  );
}

export function IdeeenLijst({
  ideeen,
  inzendingen,
  themas,
}: {
  ideeen: PubliekIdee[];
  inzendingen: Record<string, InzendStatus>;
  themas: { slug: string; naam: string }[];
}) {
  const [code, setCode] = useState("");
  const [thema, setThema] = useState("");
  const naam = (slug: string | null) => themas.find((t) => t.slug === slug)?.naam ?? "Overig";

  const gezocht = code.trim().toUpperCase();
  const status = gezocht.length >= 9 ? inzendingen[gezocht] : undefined;
  const lijst = useMemo(
    () => ideeen.filter((x) => !thema || x.thema === thema).sort((a, b) => (b.datum ?? "").localeCompare(a.datum ?? "")),
    [ideeen, thema],
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="zoek-code" className="block text-sm font-semibold" style={{ color: "var(--foreground)" }}>
            Status van je inzending
          </label>
          <input
            id="zoek-code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="PC-XXXXXX"
            className="w-full rounded-lg px-3 py-2 font-mono"
            style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
          />
          {gezocht.length >= 9 ? (
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }} role="status">
              {!status
                ? "Nog niet verwerkt. Nieuwe inzendingen verschijnen hier na de eerstvolgende wekelijkse verwerking."
                : status.status === "verwerkt"
                  ? `Verwerkt als ${status.idee}. Je vindt het idee hieronder.`
                  : status.status === "afgewezen"
                    ? `Niet opgenomen: ${status.reden ?? "geen reden vastgelegd"}.`
                    : "Ontvangen, nog niet verwerkt."}
            </p>
          ) : null}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="filter-thema" className="block text-sm font-semibold" style={{ color: "var(--foreground)" }}>
            Toon thema
          </label>
          <select
            id="filter-thema"
            value={thema}
            onChange={(e) => setThema(e.target.value)}
            className="w-full rounded-lg px-3 py-2"
            style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", color: "var(--foreground)" }}
          >
            <option value="">Alle thema&apos;s</option>
            {themas.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.naam}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-sm" style={{ color: "var(--subtle)" }}>
        {lijst.length} {lijst.length === 1 ? "idee" : "ideeën"}. Het register bevat ideeën die de AI vond in wetenschap, opinie,
        denktanks, nieuws en buitenland, ideeën die de AI zelf bedacht, en ideeën van bezoekers. Niemand heeft ze nog beoordeeld.
      </p>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lijst.map((x) => {
          const vanJou = !!status && status.idee === x.id;
          return (
            <li
              key={x.id}
              className="rounded-xl p-5 space-y-3"
              style={{ background: "var(--card-bg)", border: `${vanJou ? 2 : 1}px solid ${vanJou ? "var(--link)" : "var(--card-border)"}` }}
            >
              <div className="flex flex-wrap gap-1.5">
                <Label>{naam(x.thema)}</Label>
                <Label>{HERKOMST[x.herkomst ?? ""] ?? "Onbekend"}</Label>
                {x.soort === "systeemalternatief" ? <Label>Systeemalternatief</Label> : null}
                <Label>{STATUS[x.status ?? ""] ?? x.status}</Label>
              </div>
              <p className="leading-relaxed" style={{ color: "var(--foreground)" }}>
                {x.instrument}
              </p>
              {x.probleem ? (
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  <span className="font-semibold">Probleem: </span>
                  {x.probleem}
                </p>
              ) : null}
              {x.status === "afgewezen" && x.reden ? (
                <p className="text-sm leading-relaxed" style={{ color: "var(--subtle)" }}>
                  Niet opgenomen: {x.reden}
                </p>
              ) : null}
              <p className="text-xs" style={{ color: "var(--subtle)" }}>
                {x.id}
                {x.datum ? `, ${x.datum}` : ""}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
