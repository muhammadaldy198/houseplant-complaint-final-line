import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Seven dry days, leaves curling, since you turned my brother into pesto. I smell basil.";

// Fifteen words; the strongest word lands last.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
