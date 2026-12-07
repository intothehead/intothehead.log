import styles from "./page.module.css";
import { getMemos } from "@/data/getMemos";
import MemoBoard from "@/components/MemoBoard";

export default function MemosPage() {
  const memos = getMemos();
  return (
    <main className={styles.Page}>
      <MemoBoard memos={memos} />
    </main>
  );
}
