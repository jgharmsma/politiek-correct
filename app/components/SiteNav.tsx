import Link from "next/link";
import Image from "next/image";
import logo from "../images/politiek-correct-logo_transparent.png";
import ThemaKnop from "./ThemaKnop";

export default function SiteNav() {
  return (
    <nav
      className="border-b"
      style={{ borderColor: "var(--card-border)", background: "var(--card-bg)" }}
    >
      <div className="max-w-5xl mx-auto px-4 h-22 sm:h-24 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center">
          <Image
            src={logo}
            alt="Politiek Correct - AI Beleidsanalyse"
            height={52}
            priority
            className="logo-thema h-9 w-auto sm:h-[52px]"
          />
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/werkwijze"
            className="whitespace-nowrap text-sm font-semibold transition-colors hover:text-[var(--foreground)]"
            style={{ color: "var(--muted)" }}
          >
            <span className="sm:hidden">Werkwijze</span>
            <span className="hidden sm:inline">Hoe de AI werkt</span>
          </Link>
          <Link
            href="/methodiek"
            className="whitespace-nowrap text-sm font-semibold transition-colors hover:text-[var(--foreground)]"
            style={{ color: "var(--muted)" }}
          >
            Methodiek
          </Link>
          <span
            className="hidden sm:inline-block text-sm px-2.5 py-0.5 rounded-full font-semibold"
            style={{
              color: "var(--muted)",
              background: "var(--background)",
              border: "1px solid var(--card-border)",
            }}
          >
            Beta
          </span>
          <ThemaKnop />
        </div>
      </div>
    </nav>
  );
}
