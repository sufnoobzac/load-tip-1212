import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE =
  "Tuck the fitted sheet's last corner in to pop the first corner out, as designed.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });
