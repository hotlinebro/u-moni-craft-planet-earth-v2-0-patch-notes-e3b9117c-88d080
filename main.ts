// Planet Earth v2.0 Patch Notes — one-line changelog entry.
// Writes the entry to /output/entry.txt (gate: 1-180 chars, UTF-8, non-blank).
// Entry v3: names a specific failure plainly (Wi-Fi drops in elevators),
// ships the fix, gives a concrete workaround, and lands the dry twist
// (the stairs were fixed in v1.9) — straight changelog voice throughout.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Fixed: Wi-Fi in elevators now works. If yours still drops, take the stairs — they were fixed in v1.9.";

// Self-check gate: entry must be 1-180 chars of non-blank UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry fails gate: ${ENTRY.length} chars (must be 1-180, non-blank)`,
  );
}
const BANNED = ["PXIO", "quoter", "swap", "claim", "$0"];
for (const word of BANNED) {
  if (ENTRY.includes(word)) {
    throw new Error(`Entry contains banned word: ${word}`);
  }
}
// Must read as a genuine changelog line: open with a patch-note verb.
const PATCH_VERBS = ["Fixed", "Nerfed", "Buffed", "Known issue", "Patch"];
if (!PATCH_VERBS.some((v) => ENTRY.startsWith(v))) {
  throw new Error("Entry must open with a patch-note verb (Fixed/Nerfed/Buffed/Known issue/Patch)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
