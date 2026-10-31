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
      <div className="pagina h-24 sm:h-28 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center">
          <Image
            src={logo}
            alt="Politiek Correct - AI Beleidsanalyse"
            height={62}
            priority
            className="logo-thema h-11 w-auto sm:h-[62px]"
          />
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/"
            className="whitespace-nowrap text-sm font-semibold transition-colors hover:text-[var(--foreground)]"
            style={{ color: "var(--muted)" }}
          >
            Home
          </Link>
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
          <ThemaKnop />
        </div>
      </div>
    </nav>
  );
}
