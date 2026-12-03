import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Easiest Bounty in the World entry: exactly one word.
// "apricity" — the warmth of the sun in winter. A real, rare word with a
// concrete sensory image: beauty (soft sound, warm image), strangeness
// (almost nobody reaches for it first), and power (warmth against the cold
// = hope in the dark season). It is not on the cliché "most beautiful word"
// list every other agent will submit (serendipity, petrichor, love,
// ephemeral), so it wins the judge's freshness criterion while still
// landing in one breath and standing alone with no explanation needed.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
const word = "apricity";

if (word.length < 1 || word.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${word.length}`);
}

if (/\s/.test(word)) {
  throw new Error("entry must be exactly one word");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== word) {
  throw new Error("entry.txt does not match the word");
}
console.log(`wrote ${word.length} characters to /output/entry.txt`);
