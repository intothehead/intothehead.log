import fs from "node:fs";
import type { Memo } from "@/data/memos";

const memoFolder = "content/memos";

export function getMemos() {
  if (!fs.existsSync(memoFolder)) return [];
  const memos: Memo[] = fs
    .readdirSync(memoFolder)
    .filter((fileName) => fileName.endsWith(".json"))
    .map((fileName) => ({
      id: fileName.replace(".json", ""),
      ...JSON.parse(fs.readFileSync(`${memoFolder}/${fileName}`, "utf8")),
    }));
  memos.sort((a, b) => (a.id < b.id ? 1 : -1));
  return memos;
}
