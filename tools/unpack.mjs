/**
 * UNPACK – estrae i compendium compilati in tools/unpacked/ (per confrontare modifiche fatte in Foundry).
 * La fonte di verità resta src/ecc: le modifiche vanno riportate lì e ricompilate.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { extractPack } from "@foundryvtt/foundryvtt-cli";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
for (const name of fs.readdirSync(path.join(ROOT, "packs"))) {
  await extractPack(path.join(ROOT, "packs", name), path.join(ROOT, "tools/unpacked", name), { clean: true });
  console.log(`  estratto ${name}`);
}
