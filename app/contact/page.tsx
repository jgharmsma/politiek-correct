import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Vragen over de methodiek, bronnen of een analyse van PolitiekCorrect.com? Neem contact op.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pagina leestekst min-h-full py-12" style={{ background: "var(--background)" }}>
      <h1 className="text-3xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
        Contact
      </h1>
      <p className="leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
        Vragen over de methodiek, bronnen of een specifieke analyse? Een vast contactkanaal volgt
        zodra analyses openbaar gaan. Tot die tijd kun je de methodiek en werkwijze op deze site
        nalezen.
      </p>
      <p className="leading-relaxed mb-8 text-sm" style={{ color: "var(--subtle)" }}>
        Zie{" "}
        <Link href="/methodiek" className="text-link font-semibold">
          Methodiek
        </Link>{" "}
        en{" "}
        <Link href="/werkwijze" className="text-link font-semibold">
          Hoe de AI werkt
        </Link>
        .
      </p>
      <Link href="/" className="text-link font-semibold">
        ← Terug naar home
      </Link>
    </div>
  );
}
