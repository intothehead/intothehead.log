"use client";
import { useState, type ReactNode } from "react";
import { motion, MotionConfig } from "motion/react";
import styles from "./WriteTypeSwitch.module.css";

type WriteType = "post" | "memo";

const writeTypes: { value: WriteType; label: string }[] = [
  { value: "post", label: "일반 글" },
  { value: "memo", label: "메모" },
];

type WriteTypeSwitchProps = {
  postForm: ReactNode;
  memoForm: ReactNode;
};

export default function WriteTypeSwitch({
  postForm,
  memoForm,
}: WriteTypeSwitchProps) {
  const [writeType, setWriteType] = useState<WriteType>("post");

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.Switch} role="group" aria-label="쓸 종류">
        {writeTypes.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={writeType === value}
            className={styles.SwitchButton}
            onClick={() => setWriteType(value)}
          >
            {writeType === value && (
              <motion.span
                layoutId="write-type-indicator"
                className={styles.Indicator}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className={styles.SwitchLabel}>{label}</span>
          </button>
        ))}
      </div>
      <div className={styles.Panel} hidden={writeType !== "post"}>
        {postForm}
      </div>
      <div className={styles.Panel} hidden={writeType !== "memo"}>
        {memoForm}
      </div>
    </MotionConfig>
  );
}
