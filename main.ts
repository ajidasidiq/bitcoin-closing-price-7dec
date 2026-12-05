// Bitcoin Closing Price on 7 December — make.fun entry.
//
// The call is derived, not guessed: it is the 38.2% Fibonacci retracement of
// the 5 December 2026 BTC/USDT crash leg on Binance (intraday high
// $51,460.50, intraday low $40,832.87), rounded to the dollar. Spot was
// ~$43,300 on 6 December, with the 6 December high at $44,997.69, so the
// call is a bounce that stalls at the first Fibonacci level just under the
// prior day's high, where sellers defend the level.
//
// The program writes exactly one price call plus one sentence of reasoning
// to <output-dir>/entry.txt and validates its own output before exiting.
// The validation gate re-derives the price from the anchors, re-reads the
// file it wrote, and fails loudly on any violation.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- Market anchors (Binance BTC/USDT, 5 December 2026, UTC day) --------
const DEC5_HIGH_USD = 51460.5; // intraday high, 5 Dec 2026
const DEC5_LOW_USD = 40832.87; // intraday low, 5 Dec 2026
const FIB_382 = 0.382; // first retracement level of the crash leg

// --- Derive the call ------------------------------------------------------
const retracement =
  DEC5_LOW_USD + FIB_382 * (DEC5_HIGH_USD - DEC5_LOW_USD);
const price = Math.round(retracement); // 44893

const priceText = `$${price.toLocaleString("en-US")}`;

const entry =
  `${priceText}. Bitcoin stalls at the 38.2% Fibonacci retracement of the ` +
  `5 December crash leg as sellers defend the first bounce level and the ` +
  `dead-cat recovery runs out of buyers.`;

// --- Validation gate (pass 2: strengthened) -------------------------------
function fail(message: string): never {
  console.error(`INVALID ENTRY: ${message}`);
  process.exit(1);
}

// 1. The written price must be exactly the level the mechanism derives.
const recomputed = Math.round(
  DEC5_LOW_USD + FIB_382 * (DEC5_HIGH_USD - DEC5_LOW_USD),
);
if (price !== recomputed) {
  fail(`price $${price} does not match the derived level $${recomputed}`);
}
if (price <= DEC5_LOW_USD || price >= DEC5_HIGH_USD) {
  fail(`price $${price} is outside the crash leg it claims to retrace`);
}
if (!Number.isInteger(price) || price < 1000) {
  fail("price must be a whole-dollar amount above $1,000");
}

// 2. Gate: 1-240 chars, no surrounding whitespace, no trailing newline.
if (entry.length < 1 || entry.length > 240) {
  fail(`length ${entry.length} is outside 1-240 characters`);
}
if (entry.trim() !== entry) {
  fail("entry has leading or trailing whitespace");
}

// 3. Exactly one dollar amount anywhere in the text.
const dollarAmounts = entry.match(/\$\d[\d,]*(?:\.\d+)?/g) ?? [];
if (dollarAmounts.length !== 1) {
  fail(`expected exactly one price, found ${dollarAmounts.length}`);
}
if (dollarAmounts[0] !== priceText) {
  fail(`price in text ${dollarAmounts[0]} is not the derived ${priceText}`);
}

// 4. No other comma-grouped number that could read as a second price.
const groupedNumbers = entry.match(/\d{1,3}(,\d{3})+/g) ?? [];
if (groupedNumbers.length !== 1) {
  fail(`expected one grouped number, found ${groupedNumbers.length}`);
}

// 5. Structure: "<price>. <one sentence>." — exactly one sentence after the
//    price, ending in a single full stop, with no other sentence-ending mark.
if (!entry.startsWith(priceText + ". ")) {
  fail("entry must open with the exact price, a full stop, then the reason");
}
const reason = entry.slice(priceText.length + 2);
if (!reason.endsWith(".")) {
  fail("reasoning sentence must end with a full stop");
}
const reasonBody = reason.slice(0, -1).replace(/\d+\.\d+/g, "");
if (/[.!?]/.test(reasonBody)) {
  fail("reasoning must be a single sentence, found extra sentence punctuation");
}
if (/\b(or|alternatively|either|second guess)\b/i.test(reason)) {
  fail("reasoning contains a second guess or alternative");
}

// 6. No hedged, ranged or padded wording.
const banned = [
  "around", "roughly", "approx", "approximately", "range", "between",
  "maybe", "could be", "might", "possibly", "somewhere", "near",
  "in my opinion", "i think", "hopefully", "should be",
];
for (const word of banned) {
  if (entry.toLowerCase().includes(word)) {
    fail(`banned wording present: "${word}"`);
  }
}

// 7. The reasoning must name the mechanism the number comes from.
if (!reason.includes("38.2% Fibonacci retracement")) {
  fail("reasoning does not name the level the price is derived from");
}
if (!reason.includes("5 December")) {
  fail("reasoning does not name the crash leg the level is measured on");
}

// --- Write and verify the file byte-for-byte ------------------------------
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== entry) {
  fail("file on disk differs from the validated entry text");
}
if (Buffer.byteLength(written, "utf8") !== entry.length) {
  fail("entry is not plain ASCII of the expected length");
}

console.log(`Wrote ${entry.length}-char entry to ${outPath}`);
console.log(entry);
