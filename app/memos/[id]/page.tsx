import { notFound } from "next/navigation";
import Link from "next/link";
import { getMemos } from "@/data/getMemos";
import styles from "./page.module.css";

type MemoDetailProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  const memos = getMemos();
  if (memos.length === 0) {
    return [{ id: "no-memo" }];
  }
  return memos.map((memo) => ({ id: memo.id }));
}

export default async function MemoDetail({ params }: MemoDetailProps) {
  const { id } = await params;
  const memo = getMemos().find((item) => item.id === id);

  if (!memo) {
    notFound();
  }

  return (
    <main className={styles.Article}>
      <div className={styles.MemoHeader}>
        {memo.tags.length > 0 && (
          <div className={styles.Tags}>
            {memo.tags.map((tag) => (
              <span key={tag} className={styles.Tag}>
                #{tag}
              </span>
            ))}
          </div>
        )}
        <h1 className={styles.Title}>{memo.title || `${memo.date} 메모`}</h1>
        <time
          className={styles.Date}
          dateTime={`${memo.date.replaceAll(".", "-")}T${memo.time}`}
        >
          {memo.date} · {memo.time}
        </time>
      </div>
      <div
        className={styles.Note}
        style={{ backgroundColor: `var(--memo-${memo.color})` }}
      >
        <p className={styles.Content}>{memo.content}</p>
      </div>
      <div className={styles.MemoFooter}>
        <Link href="/memos" className={styles.BackLink}>
          ← 목록으로 돌아가기
        </Link>
      </div>
    </main>
  );
}
