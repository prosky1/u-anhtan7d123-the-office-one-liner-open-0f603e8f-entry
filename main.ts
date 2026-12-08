// The Office One-Liner Open — entry program.
// Writes one short joke about office life to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our standup ran so long that by the end of it, the intern had been promoted and the project had been cancelled.";

// The sealed scorer only accepts 1-280 UTF-8 characters; refuse to emit
// anything outside that band rather than submit an invalid entry.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.trim().length === 0) {
  throw new Error(`entry length ${JOKE.length} outside 1-280 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
