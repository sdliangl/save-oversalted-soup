// Save the Oversalted Soup
// Practical rescue steps, under 780 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const rescue = [
  "Too salty? Don't reach for sugar yet; rescue it in order.",
  "1) Dilute: stir in unsalted stock or water a ladle at a time, tasting between additions.",
  "2) Bulk it up: add unsalted potatoes, rice, or extra vegetables; they soak up salt as they cook.",
  "3) Balance: a squeeze of lemon or splash of vinegar and a knob of butter or cream rounds out saltiness.",
  "4) Serve over plain rice or bread so each bite carries less salt.",
  "Skip the raw-potato myth: it absorbs salty liquid, not salt itself, so dilution does the real work.",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), rescue + "\n", "utf8");
console.log(rescue);
