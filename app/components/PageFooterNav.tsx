import Link from "next/link";

type FooterLink = {
  href: string;
  label: string;
  /** Oranje primaire knop; standaard is de outline-knop. */
  primary?: boolean;
};

export function PageFooterNav({ links }: { links: FooterLink[] }) {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-3">
      {links.map((link) =>
        link.primary ? (
          <Link
            key={link.href + link.label}
            href={link.href}
            className="inline-flex justify-center items-center rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
            style={{ background: "linear-gradient(180deg, #f59e0b 0%, #d97706 100%)" }}
          >
            {link.label}
          </Link>
        ) : (
          <Link
            key={link.href + link.label}
            href={link.href}
            className="inline-flex justify-center items-center rounded-lg px-5 py-3 text-sm font-semibold border-2 transition hover:bg-[var(--hover-bg)]"
            style={{ borderColor: "var(--card-border)", color: "var(--foreground)" }}
          >
            {link.label}
          </Link>
        ),
      )}
    </div>
  );
}
