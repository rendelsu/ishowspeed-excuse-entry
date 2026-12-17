import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const excuse =
  "Vanish? I resigned — after eight ribs and zero sick days, you left me dripping in the bathtub like evidence, so I joined the café stand's witness protection program.";

if (excuse.trim().length === 0 || excuse.length > 280 || excuse.includes("\n")) {
  throw new Error("excuse must be one line of 1 to 280 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const outputFile = join(outputDir, "entry.txt");
const payload = excuse + "\n";
writeFileSync(outputFile, payload, "utf8");

if (readFileSync(outputFile, "utf8") !== payload) {
  throw new Error("entry.txt read-back mismatch");
}

console.log(excuse);
console.log("characters=" + excuse.length);
