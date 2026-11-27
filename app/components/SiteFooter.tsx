import Link from "next/link";
import { MENU } from "./SubNav";
import { OWNER } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="border-t mt-auto" style={{ borderColor: "var(--card-border)", background: "var(--card-bg)" }}>
      <div className="pagina py-8 space-y-4">
        <p className="text-sm" style={{ color: "var(--subtle)", maxWidth: "none" }}>
          PolitiekCorrect.com is onafhankelijk en niet gelieerd aan politieke partijen of belangenorganisaties.
          Analyses zijn gebaseerd op openbare data.
        </p>
        <nav aria-label="Voettekst" className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          <div>
            <p className="mb-2 text-sm font-semibold" style={{ color: "var(--foreground)" }}>
              Thema&apos;s
            </p>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/thema/wonen" className="text-link">
                  Wonen
                </Link>
              </li>
              <li>
                <Link href="/thema/bestaanszekerheid" className="text-link">
                  Bestaanszekerheid
                </Link>
              </li>
              <li>
                <Link href="/#thema-kaarten" className="text-link">
                  Alle thema&apos;s
                </Link>
              </li>
            </ul>
          </div>
          {Object.values(MENU).map((g) => (
            <div key={g.label}>
              <p className="mb-2 text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                {g.label}
              </p>
              <ul className="space-y-1 text-sm">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-link">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <p className="text-xs" style={{ color: "var(--subtle)" }}>
          {new Date().getFullYear()} PolitiekCorrect.com. Gepubliceerd: Wonen en Bestaanszekerheid.{" "}
          Gebouwd door{" "}
          <a href={OWNER.url} className="text-link" rel="author">
            {OWNER.name}
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
