"use client";

import { useState } from "react";
import { RuweScore } from "@/lib/data/types";
import { scoreKleur } from "@/lib/data/scores";

interface ImpactRegel {
  groep: string;
  score: RuweScore;
  toelichting: string;
}

interface AccordionProps {
  nummer: string;
  titel: string;
  maatregel: string;
  regels: ImpactRegel[];
  klimaat: RuweScore;
  uitvoerbaarheid: string;
  tijdshorizon: string;
  kwetsbaarheidsvlag?: boolean;
}

const SCORE_LABEL: Record<RuweScore, string> = {
  "++": "++",
  "+": "+",
  "0": "0",
  "-": "-",
  "--": "--",
  "?": "?",
};

function ScoreBadge({ score }: { score: RuweScore }) {
  const kleur = scoreKleur(score);
  return (
    <span
      className="inline-block text-sm font-bold px-2 py-0.5 rounded tabular-nums w-9 text-center"
      style={{ color: kleur, background: kleur + "18", border: `1px solid ${kleur}40` }}
    >
      {SCORE_LABEL[score]}
    </span>
  );
}

export default function Accordion({
  nummer,
  titel,
  maatregel,
  regels,
  klimaat,
  uitvoerbaarheid,
  tijdshorizon,
  kwetsbaarheidsvlag,
}: AccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ border: "1px solid var(--card-border)" }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-[var(--hover-bg)]"
        style={{ background: "var(--card-bg)" }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-sm font-mono shrink-0" style={{ color: "var(--subtle)" }}>
            {nummer}
          </span>
          <span className="text-base font-semibold truncate" style={{ color: "var(--foreground)" }}>
            {titel}
          </span>
          {kwetsbaarheidsvlag && (
            <span
              className="shrink-0 text-sm px-2 py-0.5 rounded"
              style={{
                color: "#e67e22",
                background: "#e67e2215",
                border: "1px solid #e67e2240",
              }}
            >
              &#9888; kwetsbaar
            </span>
          )}
        </div>
        <span
          className="text-sm shrink-0 transition-transform duration-200"
          style={{
            color: "var(--subtle)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            display: "inline-block",
          }}
        >
          &#8595;
        </span>
      </button>

      {open && (
        <div
          className="px-5 pb-5 pt-3"
          style={{
            background: "var(--background)",
            borderTop: "1px solid var(--card-border)",
          }}
        >
          <p className="text-sm mb-4" style={{ color: "var(--subtle)" }}>
            Maatregel geanalyseerd:{" "}
            <span className="font-medium" style={{ color: "var(--muted)" }}>
              {maatregel}
            </span>
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--card-border)" }}>
                  <th
                    className="text-left py-2 pr-4 font-semibold text-sm"
                    style={{ color: "var(--subtle)" }}
                  >
                    Groep
                  </th>
                  <th
                    className="text-center py-2 px-3 font-semibold text-sm w-16"
                    style={{ color: "var(--subtle)" }}
                  >
                    Score
                  </th>
                  <th
                    className="text-left py-2 pl-3 font-semibold text-sm"
                    style={{ color: "var(--subtle)" }}
                  >
                    Toelichting
                  </th>
                </tr>
              </thead>
              <tbody>
                {regels.map((r, i) => (
                  <tr
                    key={i}
                    className="hover:bg-[var(--hover-bg)] transition-colors"
                    style={{ borderBottom: "1px solid var(--card-border)" }}
                  >
                    <td className="py-2.5 pr-4 text-sm" style={{ color: "var(--foreground)" }}>
                      {r.groep}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <ScoreBadge score={r.score} />
                    </td>
                    <td className="py-2.5 pl-3 text-sm" style={{ color: "var(--muted)" }}>
                      {r.toelichting}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className="mt-4 pt-3 flex flex-wrap gap-3 text-sm"
            style={{ borderTop: "1px solid var(--card-border)", color: "var(--subtle)" }}
          >
            <span>
              Klimaat:{" "}
              <span style={{ color: "var(--muted)" }}>{klimaat}</span>
            </span>
            <span style={{ color: "var(--card-border)" }}>|</span>
            <span>
              Uitvoerbaarheid:{" "}
              <span style={{ color: "var(--muted)" }}>{uitvoerbaarheid}</span>
            </span>
            <span style={{ color: "var(--card-border)" }}>|</span>
            <span>
              Tijdshorizon:{" "}
              <span style={{ color: "var(--muted)" }}>{tijdshorizon}</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
