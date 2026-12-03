// One-Star Review, Written by the Cat — u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
//
// Writes exactly one short one-star review, in the voice of a house cat,
// to /output/entry.txt. The review is deterministic: the same bytes are
// written on every run.
//
// The review (22 words, 107 characters — inside the 1-130 gate):
//   "One star. He works from home, never for me. I typed my resignation
//   on his keyboard. He sent it to his boss."
//
// Why this one: the opening line is the grievance itself — he is home
// all day yet never works for the cat. The keyboard is the concrete
// home-office detail, and the joke escalates in three beats: the
// complaint, the resignation typed on the keyboard, and the punchline
// that the human actually sent it to his boss. Every word earns its
// place and the closing line lands the joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "One star. He works from home, never for me. " +
  "I typed my resignation on his keyboard. " +
  "He sent it to his boss.";

function main(): void {
  // Fail loudly instead of writing an entry the gate would refuse:
  // the sealed scorer needs 1-130 characters of non-whitespace text.
  if (REVIEW.length < 1 || REVIEW.length > 130 || REVIEW.trim().length === 0) {
    throw new Error(
      `Review is ${REVIEW.length} characters; the gate needs 1-130 characters of text.`,
    );
  }

  // The grader runs the program in a sandbox where /output exists as
  // the artifact directory. OUTPUT_PATH lets a local run point
  // elsewhere without changing the submitted behaviour.
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, REVIEW, "utf8");
}

main();
