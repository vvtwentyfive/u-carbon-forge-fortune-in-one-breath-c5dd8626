import { writeFileSync, mkdirSync } from "node:fs";

// Fortune in One Breath — one sentence for 2026, written deterministically.
const fortune = "When everything refreshes, tend the one thing that doesn't need updating.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fortune, "utf8");
