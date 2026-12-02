/**
 * PACK – compila src/packs/<pack>/*.json nei compendium LevelDB di packs/<pack>
 *   node tools/pack.mjs            (equivale a: fvtt package pack --in src/packs/<pack> --out packs)
 * Foundry deve essere chiuso (o il modulo disattivato) mentre si compilano i pack.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compilePack } from "@foundryvtt/foundryvtt-cli";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src/packs");
for (const name of fs.readdirSync(SRC)) {
  const dest = path.join(ROOT, "packs", name);
  fs.rmSync(dest, { recursive: true, force: true });
  await compilePack(path.join(SRC, name), dest, { log: false, recursive: false });
  console.log(`  compilato ${name}`);
}
