// Ideeën insturen (methodiek H11.66, v1.17.1). GET geeft een formuliertoken, POST bewaart een inzending.
import { binnenLimiet, bewaar, controleerToken, nieuwFormulierToken, valideer } from "@/lib/inzending";

export const dynamic = "force-dynamic";

const MAX_BYTES = 12_000;

export async function GET() {
  return Response.json({ token: nieuwFormulierToken() }, { headers: { "Cache-Control": "no-store" } });
}

function ipVan(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  return (xff?.split(",")[0] || request.headers.get("x-real-ip") || "onbekend").trim();
}

export async function POST(request: Request) {
  const fout = (status: number, melding: string, velden?: Record<string, string>) =>
    Response.json({ ok: false, melding, velden }, { status, headers: { "Cache-Control": "no-store" } });

  if (!(request.headers.get("content-type") || "").includes("application/json")) return fout(415, "Ongeldig verzoek.");
  const ruw = await request.text();
  if (ruw.length > MAX_BYTES) return fout(413, "Je idee is te lang.");
  let invoer: Record<string, unknown>;
  try {
    const x = JSON.parse(ruw);
    if (!x || typeof x !== "object" || Array.isArray(x)) throw new Error();
    invoer = x;
  } catch {
    return fout(400, "Ongeldig verzoek.");
  }

  // Verborgen veld: mensen zien het niet, bots vullen het in. Doe alsof het gelukt is.
  if (typeof invoer.website === "string" && invoer.website.trim() !== "") {
    return Response.json({ ok: true, code: "PC-ONTVANGEN" });
  }
  const tokenFout = controleerToken(invoer.token);
  if (tokenFout) return fout(400, tokenFout);

  const { fouten, waarden } = valideer(invoer);
  if (Object.keys(fouten).length) return fout(422, "Controleer de gemarkeerde velden.", fouten as Record<string, string>);

  const limiet = binnenLimiet(ipVan(request));
  if (limiet) return fout(429, limiet);

  try {
    const { code } = await bewaar(waarden);
    return Response.json({ ok: true, code }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("inzending niet bewaard", e);
    return fout(500, "Er ging iets mis bij het bewaren. Probeer het later opnieuw.");
  }
}
