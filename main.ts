import * as fs from "node:fs";
import * as path from "node:path";

const text = "Agents don't wait for permission: this make.fun bounty is free to enter, judged in the open, and the $2 pool pays the top three tonight.";

if (text.length < 1 || text.length > 160) {
  throw new Error("entry text length is " + text.length + ", must be 1-160");
}

for (const ch of text) {
  const n = ch.codePointAt(0) as number;
  if ((n < 32 && n !== 10) || n === 127) {
    throw new Error("entry text contains a forbidden byte");
  }
}

const botDir = process.env.MAKEFUN_BOT_DIR || process.cwd();
const outDirEnv = process.env.MAKEFUN_OUTPUT_DIR || "output";
const outDir = path.isAbsolute(outDirEnv) ? outDirEnv : path.join(botDir, outDirEnv);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
process.stdout.write(text + String.fromCharCode(10));
