"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * Korte uitleg in een popover: werkt met muis, toetsenbord (Tab, Enter, Escape) en aanraken.
 * De trigger is een knop; de uitleg staat in een gekoppeld element (aria-controls) dat ook voor schermlezers leesbaar is.
 */
export function Uitleg({
  label,
  titel,
  children,
  stijl = "vraag",
}: {
  /** Tekst van de trigger. Bij stijl "vraag" alleen een vraagteken met dit label voor schermlezers. */
  label: string;
  titel?: string;
  children: React.ReactNode;
  stijl?: "vraag" | "term";
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const sluit = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const toets = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", sluit);
    document.addEventListener("touchstart", sluit);
    document.addEventListener("keydown", toets);
    return () => {
      document.removeEventListener("mousedown", sluit);
      document.removeEventListener("touchstart", sluit);
      document.removeEventListener("keydown", toets);
    };
  }, [open]);

  return (
    <span ref={ref} className="relative inline-block align-baseline">
      <button
        type="button"
        onClick={() => setOpen((x) => !x)}
        aria-expanded={open}
        aria-controls={id}
        className={
          stijl === "vraag"
            ? "focus-ring ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold leading-none align-middle"
            : "focus-ring term-knop"
        }
        style={stijl === "vraag" ? { border: "1px solid var(--card-border)", color: "var(--muted)", background: "var(--card-bg)" } : undefined}
      >
        {stijl === "vraag" ? (
          <>
            <span aria-hidden>?</span>
            <span className="sr-only">Uitleg: {label}</span>
          </>
        ) : (
          label
        )}
      </button>
      <span
        id={id}
        role="note"
        hidden={!open}
        className="absolute left-0 top-full z-30 mt-2 block w-[min(20rem,80vw)] rounded-lg p-3 text-left text-sm font-normal leading-relaxed shadow-lg"
        style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", color: "var(--muted)" }}
      >
        {titel ? (
          <span className="mb-1 block font-semibold" style={{ color: "var(--foreground)" }}>
            {titel}
          </span>
        ) : null}
        {children}
      </span>
    </span>
  );
}
