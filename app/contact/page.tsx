import type { Metadata } from "next";
import Link from "next/link";
import { SubNav } from "../components/SubNav";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Vragen over de methodiek, bronnen of een analyse van PolitiekCorrect.com? Neem contact op.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pagina min-h-full py-12 space-y-6" style={{ background: "var(--background)" }}>
      <SubNav groep="over" actief="/contact" />
      <h1 className="text-3xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
        Contact
      </h1>
      <p className="leading-relaxed" style={{ color: "var(--muted)", maxWidth: "none" }}>
        Vragen over de methodiek, bronnen of een specifieke analyse? Een vast contactkanaal volgt
        zodra analyses openbaar gaan. Tot die tijd kun je de methodiek en werkwijze op deze site
        nalezen via de knoppen onderaan de pagina.
      </p>
      <p className="leading-relaxed mt-4" style={{ color: "var(--muted)", maxWidth: "none" }}>
        Heb je een idee voor beter beleid? Stuur het in via{" "}
        <Link href="/ideeen" className="text-link">
          ideeën insturen
        </Link>
        .
      </p>
    </div>
  );
}
