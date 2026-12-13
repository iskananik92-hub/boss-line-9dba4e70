import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Thanks for renaming final_v7_REAL to final_v8 at 11:47pm, then asking why version control is messy — congratulations, you are now the merge conflict.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
