// The 3-Ingredient Home Recipe That Tastes Expensive
// Writes one recipe line (<=160 chars) to /output/entry.txt.
// Uses MAKEFUN_OUTPUT_DIR when set, otherwise a local output folder.
// Three ingredients: salmon, butter, lemon. The trick: a ripping-hot pan
// and nutty brown butter, finished with lemon and flaky salt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Pan-seared salmon, browned butter and lemon: sear the fillet in a ripping-hot pan, baste in nutty brown butter, finish with lemon and flaky salt.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
