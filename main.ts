// The Printer Finally Answers — second entry for make.fun.
// The office printer, after 214,803 pages, finally says its piece.
// This program writes that one line to /output/entry.txt, exactly as-is.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Error 41 is not a jam. I have printed 214,803 pages for you, and not one of them ever said thank you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
