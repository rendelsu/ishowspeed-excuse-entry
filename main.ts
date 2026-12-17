import { mkdirSync as makeRainShelterDir, readFileSync as peekBack, writeFileSync as dripOntoDisk } from "node:fs";
import { join as stitchPath } from "node:path";

// The umbrella speaks for itself: resignation letter, not a vanishing act.
process.umask(0o022);

const ribCount = 8;
const sickDaysGranted = 0;
const umbrellaResignation =
  "Vanish? I resigned — after eight ribs and zero sick days, you left me dripping in the bathtub like evidence, so I joined the café stand's witness protection program.";

function assertSingleBreath(line) {
  const trimmedBreath = line.trim();
  if (trimmedBreath.length === 0) throw new Error("the umbrella said nothing at all");
  if (line.length > 280) throw new Error(`resignation ran ${line.length} characters, past the 280 limit`);
  if (line.includes("\n") || line.includes("\r")) throw new Error("one line only, no puddle breaks");
}

assertSingleBreath(umbrellaResignation);
const grievanceSummary = `ribs=${ribCount} sickDays=${sickDaysGranted} bathtubEvidence=true`;
console.log(grievanceSummary);

const shelterDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
makeRainShelterDir(shelterDir, { recursive: true, mode: 0o755 });

const confessionFile = stitchPath(shelterDir, "entry.txt");
const confessionPayload = umbrellaResignation + "\n";
dripOntoDisk(confessionFile, confessionPayload, "utf8");

const readBackConfession = peekBack(confessionFile, "utf8");
if (readBackConfession !== confessionPayload) {
  throw new Error("entry.txt read-back did not match the resignation letter");
}

console.log(umbrellaResignation);
console.log("characters=" + umbrellaResignation.length);
