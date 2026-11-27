"use client";

import { useId, useRef, useState } from "react";

/** Toegankelijke tabs (WAI-ARIA): pijltjestoetsen wisselen, Tab gaat naar de inhoud. */
export function VoorstelTabs({ tabs }: { tabs: { id: string; label: string; inhoud: React.ReactNode }[] }) {
  const [actief, setActief] = useState(0);
  const basis = useId();
  const knoppen = useRef<(HTMLButtonElement | null)[]>([]);
  if (tabs.length === 1) return <>{tabs[0].inhoud}</>;
  const kies = (i: number) => {
    const n = (i + tabs.length) % tabs.length;
    setActief(n);
    knoppen.current[n]?.focus();
  };
  return (
    <div className="space-y-4">
      <div role="tablist" aria-label="Wijzigingen in het voorstel" className="flex gap-2 border-b" style={{ borderColor: "var(--card-border)" }}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              knoppen.current[i] = el;
            }}
            role="tab"
            id={`${basis}-tab-${t.id}`}
            aria-selected={i === actief}
            aria-controls={`${basis}-paneel-${t.id}`}
            tabIndex={i === actief ? 0 : -1}
            onClick={() => setActief(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") kies(i + 1);
              if (e.key === "ArrowLeft") kies(i - 1);
            }}
            className="-mb-px px-4 py-2 text-sm font-semibold"
            style={{
              color: i === actief ? "var(--foreground)" : "var(--muted)",
              borderBottom: `2px solid ${i === actief ? "var(--link)" : "transparent"}`,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.id} role="tabpanel" id={`${basis}-paneel-${t.id}`} aria-labelledby={`${basis}-tab-${t.id}`} hidden={i !== actief} tabIndex={0}>
          {t.inhoud}
        </div>
      ))}
    </div>
  );
}
