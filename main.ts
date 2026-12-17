import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Formula: [name], [specific leak] costing [team] [number]/month? [peer] fixed it in [time]; want the [result] playbook?",
  "Example: Maya, duplicate invoices costing Ops $4,200/month? Northwind fixed it in 12 minutes; want the zero-rework playbook?",
].join("\n");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
try {
  chmodSync(outputDir, 0o755);
} catch {
  // The grader may own the output directory; writing must still proceed.
}

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${entry}\n`, { encoding: "utf8", mode: 0o644 });
try {
  chmodSync(outputPath, 0o644);
} catch {
  // Keep the successful write even if chmod is unavailable.
}
