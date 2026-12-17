import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "u up? pillow here. you flipped me for the cold side, drooled on both, then cried about your ex till 3. i'm not bedding, i'm evidence.";

if (line.length < 1 || line.length > 140 || !line.endsWith(".")) {
  throw new Error(`invalid entry: ${line.length} chars`);
}

const here = dirname(fileURLToPath(import.meta.url));
for (const dir of ["/output", join(here, "output")]) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
  } catch {
    // Grader provides /output; local runs fall back to ./output.
  }
}
console.log(line);
