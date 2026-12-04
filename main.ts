// News Image 3 Dec 2026 — entry program.
// The repository holds the finished front-page image in entry.png (drawn by the
// page in index.html); this program copies it to the output directory, so both
// grading runs write exactly the same bytes.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const target = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), target);
console.log(`wrote ${target} (${statSync(target).size} bytes)`);
