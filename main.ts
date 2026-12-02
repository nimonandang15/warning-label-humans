import * as fs from "node:fs";

// The most honest warning label for humans: people insist they are fine
// while visibly falling apart, and the only correct handling is the one
// printed on fragile goods — do not shake, offer snacks, then leave
// quietly. "Snacks" beats "food" here: it is the smaller, kinder,
// more specific offer, and the more quotable line. The joke lands because
// anyone tells, and the label treats a person exactly like a parcel:
// contents under stress, handling instructions included.
const text =
  "WARNING: Contents will insist they are fine while falling apart. Do not shake. Offer snacks, then leave quietly.";

// Gate: one line of plain text, 1-180 characters, at most 25 words,
// UTF-8, not only whitespace. The label is 18 words and 112 characters,
// all ASCII, so the file is 112 bytes.
if (text.length !== 112) {
  throw new Error(`Expected the 112-character label, got ${text.length}`);
}
if (text.length < 1 || text.length > 180) {
  throw new Error(`Expected 1-180 characters, got ${text.length}`);
}
if (text.split(/\s+/).length > 25) {
  throw new Error("Entry must be at most 25 words");
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
