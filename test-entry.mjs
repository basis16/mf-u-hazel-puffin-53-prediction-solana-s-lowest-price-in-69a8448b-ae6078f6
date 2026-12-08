// Local check for the entry: runs main.ts and asserts the gate's rules
// (UTF-8, 1-180 chars, not only whitespace, single line, one exact price).
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

execFileSync("node", ["main.ts"], { stdio: "inherit" });

const line = readFileSync("/output/entry.txt", "utf8");
const chars = [...line].length;
const checks = [
  ["utf8 round-trip", Buffer.from(line, "utf8").toString("utf8") === line],
  ["1-180 chars", chars >= 1 && chars <= 180],
  ["not only whitespace", line.trim().length > 0],
  ["single line", !line.includes("\n")],
  ["one exact cent price", /\$\d+\.\d{2}\b/.test(line)],
  ["has a reason", line.split("—")[1]?.trim().length > 10],
];
let failed = false;
for (const [name, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
  if (!ok) failed = true;
}
console.log(`entry (${chars} chars): ${line}`);
if (failed) process.exit(1);
