// Save the Oversalted Soup
// Dilution is the only real fix, so the plan removes and replaces broth, then rebalances with acid, fat and unsalted bulk.
// The whole entry is the text below: the program writes it, unchanged and
// deterministic, to entry.txt in the output directory the grader provides
// (MAKEFUN_OUTPUT_DIR locally, /output in the sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "1. Ladle out one third of the soup; freeze it as seasoning for a future unsalted pot.\n2. Replace it with the same volume of hot water and simmer 5 minutes.\n3. Stir in unsalted bulk: a rinsed tin of beans or 2 cups frozen vegetables, plus 1 cup cooked rice or small pasta if you have it.\n4. Simmer 8 more minutes. Add 2 teaspoons lemon juice or vinegar, 1 teaspoon sugar and 1 tablespoon olive oil.\n5. Taste before adding anything else; serve with unsalted bread. Still salty? Repeat step 1 once — never just add potato and hope.\nWhy it works: dilution lowers the salt in every spoonful, while acid, fat and bulk make the remaining salt taste balanced.";

const cap = 780;
if (entry.length === 0 || entry.length > cap) {
  throw new Error(`entry must be 1..${cap} characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
