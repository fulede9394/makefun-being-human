// Files the disappointed customer's verdict on being human.
import fs from "node:fs";
import path from "node:path";

const verdictDesk = {
  destination: process.env.MAKEFUN_OUTPUT_DIR
    ? path.join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
  wordCap: 25,
  characterCap: 180,
  review:
    "No manual included, needs eight hours of charging nightly, knees expired at thirty, emotions leak without warning, and death isn't covered by warranty: 2 stars.",
};

function validate(candidate: string, wordCap: number, characterCap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("review must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("review must stay on one line");
  }
  const words = trimmed.split(/\s+/).length;
  if (words > wordCap) {
    throw new Error(`review has ${words} words, over ${wordCap}`);
  }
  if ([...trimmed].length > characterCap) {
    throw new Error(`review exceeds ${characterCap} characters`);
  }
  if (!/\d stars?\.$/.test(trimmed)) {
    throw new Error("review must end with a star rating");
  }
  return trimmed;
}

function fileVerdict(): void {
  const text = validate(verdictDesk.review, verdictDesk.wordCap, verdictDesk.characterCap);
  fs.mkdirSync(path.dirname(verdictDesk.destination), { recursive: true });
  fs.writeFileSync(verdictDesk.destination, `${text}\n`, "utf8");
}

fileVerdict();
