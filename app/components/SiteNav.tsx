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
      <div className="pagina flex flex-col gap-3 py-3 sm:h-28 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-0">
        <div className="flex items-center justify-between gap-3 sm:contents">
          <Link href="/" className="shrink-0">
            <Image
              src={logo}
              alt="Politiek Correct - AI Beleidsanalyse"
              height={62}
              width={238}
              priority
              className="logo-thema h-12 w-auto max-w-[min(100%,13.5rem)] sm:h-[62px] sm:max-w-none"
            />
          </Link>
          <div className="sm:hidden">
            <ThemaKnop />
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/"
            className="hidden whitespace-nowrap text-sm font-semibold transition-colors hover:text-[var(--foreground)] sm:inline"
            style={{ color: "var(--muted)" }}
          >
            Home
          </Link>
          <Link
            href="/werkwijze"
            className="whitespace-nowrap text-sm font-semibold transition-colors hover:text-[var(--foreground)]"
            style={{ color: "var(--muted)" }}
          >
            Werkwijze
          </Link>
          <Link
            href="/argumenten"
            className="whitespace-nowrap text-sm font-semibold transition-colors hover:text-[var(--foreground)]"
            style={{ color: "var(--muted)" }}
          >
            Argumenten
          </Link>
          <Link
            href="/methodiek"
            className="whitespace-nowrap text-sm font-semibold transition-colors hover:text-[var(--foreground)]"
            style={{ color: "var(--muted)" }}
          >
            Methodiek
          </Link>
          <Link
            href="/ideeen"
            className="whitespace-nowrap text-sm font-semibold transition-colors hover:text-[var(--foreground)]"
            style={{ color: "var(--muted)" }}
          >
            Ideeën
          </Link>
          <div className="hidden sm:block">
            <ThemaKnop />
          </div>
        </div>
      </div>
    </nav>
  );
}
