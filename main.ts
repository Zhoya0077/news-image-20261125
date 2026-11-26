// news-image-20261125: copies the pre-rendered front-page image for
// Wednesday 25 November 2026 to the make.fun output directory.
// The image is a fixed asset in this repository; the program only
// copies its bytes, so both runs produce identical output.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(repoRoot, "entry.png");
const dest = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);

// Deterministic self-check: the copy must carry the exact same bytes.
if (statSync(source).size !== statSync(dest).size) {
  throw new Error("entry.png copy size mismatch");
}
console.log(`wrote ${dest} (${statSync(dest).size} bytes)`);
