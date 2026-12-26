import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

// The pitch line now lives in its own module.
import { entry } from "./sentence.ts";

export function validate(text: string): string {
  const len = text.length;
  // Assertion: the sentence must be 1-199 characters with no trailing whitespace.
  if (len < 1 || len > 199) {
    throw new Error("entry must be between 1 and 199 characters, got " + len);
  }
  if (/\s$/.test(text)) {
    throw new Error("entry must not end with whitespace");
  }
  return text;
}

async function main(): Promise<void> {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const line = validate(entry);
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, line, "utf8");
  console.log("length: " + line.length);
  console.log(line);
}

await main();
