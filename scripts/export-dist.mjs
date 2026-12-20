import { cpSync, existsSync, renameSync } from "node:fs";
import { join } from "node:path";

const source = ".vercel/output/static";
const target = "dist";

if (!existsSync(source)) {
  console.error("[export] No build output at .vercel/output/static");
  process.exit(1);
}

cpSync(source, target, { recursive: true });

const shell = join(target, "_shell.html");
const index = join(target, "index.html");
if (existsSync(shell) && !existsSync(index)) renameSync(shell, index);

console.log("[export] Wrote static site to dist/");
