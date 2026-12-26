// Tell my charger I forgive it.
// Sixteen candidates were written and compared this round.
// Concrete scene, unexpected turn at the end.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "1% left: tell my mom I did eat, tell my group chat I saw nothing, tell my charger I forgive it.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final entry locked under the cap.
