import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const letter =
  "Hey, I heard. Typing one wrong word into a seed phrase and watching the door lock feels like dropping your only house key through a storm drain while you stare at it. That numb, panicky heat in your face is not proof you are careless with money; it is what anyone feels when a tiny slip suddenly becomes permanent. Keep one plain rule from this: send five dollars first, every time, and never press an irreversible button when you are tired or rushed. You can grieve the loss for a day without deciding you are bad at this. Put the laptop in another room tonight and let your head clear.";

if (letter.length < 1 || letter.length > 700) {
  throw new Error(`entry length ${letter.length} outside gate 1-700`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, letter.replace(/\s+/g, " ").trim() + "\n", "utf8");
chmodSync(out, 0o644);
