import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-full max-w-3xl mx-auto px-4 py-12" style={{ background: "var(--background)" }}>
      <h1 className="text-3xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
        Contact
      </h1>
      <p className="leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
        Vragen over de methodiek, bronnen of een specifieke analyse? Neem contact op via het kanaal dat
        voor jou het handigst is. We lezen alle berichten, maar kunnen niet op elk verzoek individueel
        reageren.
      </p>
      <p className="leading-relaxed mb-8 text-sm" style={{ color: "var(--subtle)" }}>
        (Voeg hier wanneer beschikbaar een e-mailadres of formulier toe.)
      </p>
      <Link href="/" className="text-link font-semibold">
        ← Terug naar home
      </Link>
    </div>
  );
}
