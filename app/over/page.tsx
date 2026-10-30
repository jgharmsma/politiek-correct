import Link from "next/link";

export default function OverPage() {
  return (
    <div className="min-h-full max-w-3xl mx-auto px-4 py-12" style={{ background: "var(--background)" }}>
      <h1 className="text-3xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
        Over PolitiekCorrect.com
      </h1>
      <p className="leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
        PolitiekCorrect.com is een onafhankelijk platform dat overheidsbeleid analyseert en doorrekent
        op impact per belangengroep, op basis van openbare bronnen en transparante methodiek.
      </p>
      <p className="leading-relaxed mb-8" style={{ color: "var(--muted)" }}>
        Wij zijn niet gelieerd aan politieke partijen of belangenorganisaties. De analyses zijn bedoeld
        om burgers en professionals te informeren, niet om te sturen op stemgedrag.
      </p>
      <Link href="/" className="text-link font-semibold">
        ← Terug naar home
      </Link>
    </div>
  );
}
