import Link from "next/link";
import Image from "next/image";
import logo from "../images/politiek-correct-logo_transparent.png";

export default function SiteNav() {
  return (
    <nav
      className="border-b"
      style={{ borderColor: "var(--card-border)", background: "var(--card-bg)" }}
    >
      <div className="max-w-5xl mx-auto px-4 h-22 sm:h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src={logo}
            alt="Politiek Correct - AI Beleidsanalyse"
            height={52}
            priority
          />
        </Link>

        <div className="flex items-center gap-5">
          <Link
            href="/werkwijze"
            className="text-sm font-semibold transition-colors hover:text-[var(--foreground)]"
            style={{ color: "var(--muted)" }}
          >
            Hoe de AI werkt
          </Link>
          <Link
            href="/methodiek"
            className="text-sm font-semibold transition-colors hover:text-[var(--foreground)]"
            style={{ color: "var(--muted)" }}
          >
            Methodiek
          </Link>
          <span
            className="text-sm px-2.5 py-0.5 rounded-full font-semibold"
            style={{
              color: "var(--muted)",
              background: "var(--background)",
              border: "1px solid var(--card-border)",
            }}
          >
            Beta
          </span>
        </div>
      </div>
    </nav>
  );
}
