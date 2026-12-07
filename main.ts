import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// The entry: one line, at most 280 characters, saying exactly what the
// entrant would spend their last $100 on and why.
const ENTRY =
  "My last $100 buys a week of groceries — rice, beans, eggs, bread — and a bus pass, because I've been hungry before and it never once helped me land a job.";

const ROOT = new URL(".", import.meta.url).pathname;
const env = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = env
  ? isAbsolute(env)
    ? env
    : resolve(ROOT, env)
  : join(ROOT, "out");

// Never delete the output directory: create it if missing and write into it.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
