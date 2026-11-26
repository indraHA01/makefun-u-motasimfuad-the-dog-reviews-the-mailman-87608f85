// makefun-u-motasimfuad-the-dog-reviews-the-mailman-87608f85
// The Dog Reviews the Mailman: one funny one-line review a dog gives
// the mailman, under 200 characters.
// Node 22, no dependencies, no network: writes the review to
// /output/entry.txt and checks the house gate itself before writing
// (1-200 Unicode code points, one line, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

// The review. Angle: a literal one-star product review, written by the
// dog as a dissatisfied customer — the rarest take in a field of barking
// jokes, because the review format IS the joke: the mailman is rated
// like a delivery service, on dog criteria only.
//   - "One star" + "Would not recommend" — the review frame, straight
//     from the bounty's own title (the dog REVIEWS the mailman).
//   - "smells like every dog on the street" — the grievance is a dog's:
//     suspicion and jealousy, sniffed, not reasoned.
//   - "shoves paper through my slot I can't eat" — mailman-specific
//     (the letter slot) and dog-priority (can I eat it? no).
//   - "leaves before fetch" — the daily insult: he comes, he never plays.
//   - "Will bark again tomorrow" — the turn at the end: the dog's small
//     triumph. He hates the service and still shows up for it, daily.
const REVIEW =
  "One star. He comes every day, smells like every dog on the street, shoves paper through my slot I can't eat, and leaves before fetch. Would not recommend. Will bark again tomorrow.";

// House gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// counted as Unicode code points, and not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
const OUT_PATH = "/output/entry.txt";

// Count Unicode code points (not UTF-16 units, not bytes).
function codePointCount(text: string): number {
  return [...text].length;
}

function main(): void {
  const text = REVIEW;
  if (codePointCount(text) < MIN_CHARS || codePointCount(text) > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} code points, got ${codePointCount(text)}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, text, "utf-8");
}

main();
