import { compilePack } from "@foundryvtt/foundryvtt-cli";
import { rmSync } from "node:fs";

const packs = ["equipamentos-1", "tracos", "efeitos", "criaturas", "carousing_tables"];

for (const name of packs) {
  rmSync(`packs/${name}`, { recursive: true, force: true });
  await compilePack(`packs-source/v14/${name}`, `packs/${name}`, { recursive: true });
  console.log(`packed ${name}`);
}
