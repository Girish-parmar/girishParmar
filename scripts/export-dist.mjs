import { cpSync, existsSync, renameSync } from "node:fs";
import { join } from "node:path";

const candidates = [".output/public", ".vercel/output/static", ".output"];
const source = candidates.find((dir) => existsSync(join(dir, "index.html")) || existsSync(dir));
const target = "dist";

if (!source) {
  console.error("[export] No build output found");
  process.exit(1);
}

cpSync(source, target, { recursive: true });

const shell = join(target, "_shell.html");
const index = join(target, "index.html");
if (existsSync(shell) && !existsSync(index)) renameSync(shell, index);

console.log(`[export] Wrote static site to dist/ from ${source}`);
if (existsSync(".output")) console.log("[export] Hostinger output is .output");
