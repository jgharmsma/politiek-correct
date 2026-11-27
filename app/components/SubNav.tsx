import Link from "next/link";

// Subnavigatie binnen een menugroep (methodiek H10): Hoe het werkt, Meedoen en Over.
export const MENU = {
  werkt: {
    label: "Hoe het werkt",
    links: [
      { href: "/werkwijze", label: "Werkwijze" },
      { href: "/methodiek", label: "Methodiek" },
      { href: "/begrippen", label: "Begrippen" },
    ],
  },
  meedoen: {
    label: "Meedoen",
    links: [
      { href: "/ideeen", label: "Ideeën insturen" },
      { href: "/argumenten", label: "Argumenten" },
    ],
  },
  over: {
    label: "Over",
    links: [
      { href: "/over", label: "Over PolitiekCorrect" },
      { href: "/over#contact", label: "Contact" },
    ],
  },
} as const;

export function SubNav({ groep, actief }: { groep: keyof typeof MENU; actief: string }) {
  const g = MENU[groep];
  return (
    <nav aria-label={g.label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold" style={{ color: "var(--subtle)" }}>
        {g.label}:
      </span>
      {g.links.map((l) => {
        const isActief = l.href === actief;
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={isActief ? "page" : undefined}
            className="rounded-full px-3 py-1 text-sm font-semibold"
            style={{
              color: isActief ? "var(--card-bg)" : "var(--foreground)",
              background: isActief ? "var(--foreground)" : "var(--card-bg)",
              border: "1px solid var(--card-border)",
            }}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
