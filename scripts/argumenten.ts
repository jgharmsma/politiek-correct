import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { bouwProef } from "../lib/argumenten/proef";
import { naarPubliek } from "../lib/argumenten/publiek";
import { keurGoed, markeerGeplaatst, pasTekstAan, plaatsAutomatisch, wijsAf } from "../lib/argumenten/terugkoppeling";

const wortel = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const registerPad = resolve(wortel, "onderzoek/argumenten/proef-vpb/register.json");
const publiekPad = resolve(wortel, "lib/data/argumenten/proef.json");

function leesRegister() {
  return JSON.parse(readFileSync(registerPad, "utf8"));
}

function schrijfRegister(register: unknown) {
  mkdirSync(dirname(registerPad), { recursive: true });
  writeFileSync(registerPad, `${JSON.stringify(register, null, 2)}\n`);
}

function publiceer() {
  const register = bouwProef();
  schrijfRegister(register);
  const bestand = { methodiekVersie: "1.15" as const, dossiers: [naarPubliek(register)] };
  mkdirSync(dirname(publiekPad), { recursive: true });
  writeFileSync(publiekPad, `${JSON.stringify(bestand, null, 2)}\n`);
  console.log(`Geschreven: ${register.argumenten.length} argumenten, ${register.terugkoppelingen.length} concepten.`);
}

const [cmd, id, extra] = process.argv.slice(2);
const op = new Date().toISOString();

if (!cmd || cmd === "publiceer") {
  publiceer();
} else if (cmd === "lijst") {
  for (const item of leesRegister().terugkoppelingen) {
    console.log(`${item.id}\t${item.status}\t${item.fase}\t${item.tekst.slice(0, 80)}`);
  }
} else if (cmd === "goedkeuren") {
  schrijfRegister(keurGoed(leesRegister(), id, op));
} else if (cmd === "afwijzen") {
  schrijfRegister(wijsAf(leesRegister(), id, extra ?? "Afgewezen door een beheerder.", op));
} else if (cmd === "tekst") {
  schrijfRegister(pasTekstAan(leesRegister(), id, extra ?? "", op));
} else if (cmd === "geplaatst") {
  schrijfRegister(markeerGeplaatst(leesRegister(), id, op));
} else if (cmd === "plaats-automatisch") {
  plaatsAutomatisch();
} else {
  console.error("Gebruik: publiceer | lijst | goedkeuren <id> | afwijzen <id> [reden] | tekst <id> <tekst> | geplaatst <id>");
  process.exit(1);
}
