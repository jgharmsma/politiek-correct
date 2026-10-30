"use client";

import { useEffect, useState } from "react";

type Thema = "licht" | "donker";

function huidigThema(): Thema {
  const gekozen = document.documentElement.dataset.theme;
  if (gekozen === "dark") return "donker";
  if (gekozen === "light") return "licht";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "donker" : "licht";
}

export default function ThemaKnop() {
  const [thema, setThema] = useState<Thema | null>(null);

  useEffect(() => setThema(huidigThema()), []);

  function wissel() {
    const nieuw: Thema = huidigThema() === "donker" ? "licht" : "donker";
    document.documentElement.dataset.theme = nieuw === "donker" ? "dark" : "light";
    try {
      localStorage.setItem("thema", nieuw === "donker" ? "dark" : "light");
    } catch {
      /* opslag niet beschikbaar: keuze geldt alleen voor deze pagina */
    }
    setThema(nieuw);
  }

  const label = thema === "donker" ? "Schakel naar licht thema" : "Schakel naar donker thema";

  return (
    <button
      type="button"
      onClick={wissel}
      aria-label={label}
      title={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[var(--hover-bg)]"
      style={{ color: "var(--muted)", border: "1px solid var(--card-border)" }}
    >
      {thema === "donker" ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <circle cx="12" cy="12" r="4" />
          <path
            d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}
