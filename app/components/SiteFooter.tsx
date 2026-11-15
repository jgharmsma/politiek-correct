import { PageFooterNav } from "./PageFooterNav";

export default function SiteFooter() {
  return (
    <footer className="border-t mt-auto" style={{ borderColor: "var(--card-border)", background: "var(--card-bg)" }}>
      <div className="pagina py-8 space-y-4">
        <p className="text-sm" style={{ color: "var(--subtle)", maxWidth: "none" }}>
          PolitiekCorrect.com is onafhankelijk en niet gelieerd aan politieke partijen of belangenorganisaties.
          Analyses zijn gebaseerd op openbare data.
        </p>
        <PageFooterNav
          links={[
            { href: "/methodiek", label: "Methodiek" },
            { href: "/argumenten", label: "Argumenten" },
            { href: "/werkwijze", label: "Werkwijze" },
            { href: "/over", label: "Over" },
            { href: "/contact", label: "Contact" },
          ]}
        />
        <p className="text-xs" style={{ color: "var(--subtle)" }}>
          {new Date().getFullYear()} PolitiekCorrect.com. Eerste thema gepubliceerd: Wonen.
        </p>
      </div>
    </footer>
  );
}
