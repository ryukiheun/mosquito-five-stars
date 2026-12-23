// The Mosquito That Found You at 3 A.M.: One Line
// Writes the mosquito's one line (83 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:07 a.m.: ceiling fan to pillow to your left eyelid. Five stars, already rebooked.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
