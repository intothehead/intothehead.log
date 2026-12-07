"use client";
import {
  useRef,
  useState,
  useTransition,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { deleteMemo } from "@/app/memos/actions";
import type { Memo } from "@/data/memos";
import styles from "./MemoCard.module.css";

const keepTextSharp = () => {};

type MemoCardProps = {
  memo: Memo;
  tilt: number;
  order: number;
  onDeleted: (id: string) => void;
};

export default function MemoCard({
  memo,
  tilt,
  order,
  onDeleted,
}: MemoCardProps) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
  const deleteButtonRef = useRef<HTMLButtonElement>(null);

  function toggleConfirm() {
    setIsConfirmOpen(!isConfirmOpen);
    setError("");
  }

  function closeOnEscape(e: KeyboardEvent<HTMLFormElement>) {
    if (e.key !== "Escape") return;
    setIsConfirmOpen(false);
    setError("");
    deleteButtonRef.current?.focus();
  }

  function submitDelete(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password"));
    setError("");
    startTransition(async () => {
      const result = await deleteMemo(memo.id, password);
      if (result.ok) {
        onDeleted(memo.id);
      } else {
        setError(result.message);
      }
    });
  }

  return (
    <motion.li
      layout="position"
      className={styles.Memo}
      style={{ backgroundColor: `var(--memo-${memo.color})` }}
      onUpdate={keepTextSharp}
      initial={{ opacity: 0, y: 24, rotate: 0 }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: tilt,
        transition: {
          type: "spring",
          stiffness: 220,
          damping: 22,
          delay: Math.min(order, 8) * 0.05,
        },
      }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <Link href={`/memos/${memo.id}`} className={styles.CardLink}>
        <time
          className={styles.Date}
          dateTime={`${memo.date.replaceAll(".", "-")}T${memo.time}`}
        >
          {memo.date} · {memo.time}
        </time>
        {memo.title && <h2 className={styles.Title}>{memo.title}</h2>}
        <p className={styles.Content}>{memo.content}</p>
        {memo.tags.length > 0 && (
          <div className={styles.Tags}>
            {memo.tags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>
        )}
      </Link>
      <button
        ref={deleteButtonRef}
        type="button"
        aria-label="메모 삭제"
        aria-expanded={isConfirmOpen}
        className={styles.DeleteButton}
        onClick={toggleConfirm}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
          />
        </svg>
      </button>
      <AnimatePresence>
        {isConfirmOpen && (
          <motion.form
            className={styles.Confirm}
            onSubmit={submitDelete}
            onKeyDown={closeOnEscape}
            onUpdate={keepTextSharp}
            initial={{ opacity: 0, scale: 0.6, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 500, damping: 22 }}
          >
            <input
              type="password"
              name="password"
              aria-label="비밀번호"
              placeholder="비밀번호"
              required
              autoFocus
              readOnly={isPending}
              className={styles.PasswordInput}
            />
            <button
              type="submit"
              disabled={isPending}
              className={styles.ConfirmButton}
            >
              {isPending ? "삭제 중" : "삭제"}
            </button>
            {error && (
              <p className={styles.Error} role="alert">
                {error}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </motion.li>
  );
}
