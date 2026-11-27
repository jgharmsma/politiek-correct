import Link from "next/link";
import { begrip } from "@/lib/begrippen";
import { Uitleg } from "./Uitleg";

/**
 * Begrip met uitleg uit lib/begrippen.ts. Gebruik het bij het eerste voorkomen op een pagina; daarna gewone tekst.
 * `tekst` is wat er in de zin staat (standaard de term zelf).
 */
export function Term({ id, tekst }: { id: string; tekst?: string }) {
  const b = begrip(id);
  return (
    <Uitleg label={tekst ?? b.term} titel={b.term} stijl="term">
      {b.uitleg}{" "}
      <Link href={`/begrippen#${b.id}`} className="text-link">
        Alle begrippen
      </Link>
    </Uitleg>
  );
}
