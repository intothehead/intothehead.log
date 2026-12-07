"use client";
import { useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import MemoCard from "@/components/MemoCard";
import type { Memo } from "@/data/memos";
import styles from "./MemoBoard.module.css";

const tilts = [-1.5, 1, -0.5, 1.5, -1, 0.5];

export default function MemoBoard({ memos }: { memos: Memo[] }) {
  const [selectedTag, setSelectedTag] = useState("전체");
  const [deletedIds, setDeletedIds] = useState<string[]>([]);
  const liveMemos = memos.filter((memo) => !deletedIds.includes(memo.id));
  const tags = ["전체", ...new Set(liveMemos.flatMap((memo) => memo.tags))];
  const activeTag = tags.includes(selectedTag) ? selectedTag : "전체";
  const shownMemos =
    activeTag === "전체"
      ? liveMemos
      : liveMemos.filter((memo) => memo.tags.includes(activeTag));

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.Intro}>
        <h1 className={styles.MainTitle}>메모</h1>
        <p className={styles.MemoCount}>총 {liveMemos.length}개의 메모</p>
      </div>
      {tags.length > 1 && (
        <div className={styles.TagFilter}>
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={activeTag === tag}
              className={styles.TagButton}
              onClick={() => setSelectedTag(tag)}
            >
              {tag === "전체" ? tag : `#${tag}`}
            </button>
          ))}
        </div>
      )}
      {liveMemos.length === 0 && (
        <p className={styles.Empty}>아직 남긴 메모가 없어요.</p>
      )}
      <ul className={styles.Board}>
        <AnimatePresence mode="popLayout">
          {shownMemos.map((memo, index) => (
            <MemoCard
              key={memo.id}
              memo={memo}
              tilt={tilts[memos.indexOf(memo) % tilts.length]}
              order={index}
              onDeleted={(id) => setDeletedIds((ids) => [...ids, id])}
            />
          ))}
        </AnimatePresence>
      </ul>
    </MotionConfig>
  );
}
