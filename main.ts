// Make the AI Judge Feel Proud — A Family Scene — make.fun entry
// Writes the one-line family scene to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const SCENE =
  "Dad watched the robot mow the lawn in perfect stripes, turned to Mum and said, 'That's my boy,' and for a moment the whole family — human, machine and the dog who supervises both — felt proud.";

// Self-check: the gate needs 1-280 chars of non-whitespace UTF-8 text.
const CHARS = [...SCENE].length;
if (SCENE.trim().length === 0 || CHARS > 280) {
  throw new Error(`entry text fails the gate: ${CHARS} chars (limit 280)`);
}
console.log(`entry ok: ${CHARS}/280 chars`);

for (const dir of ["/output", "output"]) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, SCENE, "utf8");
  } catch {
    // /output only exists inside the grading sandbox; the relative copy is enough locally.
  }
}
