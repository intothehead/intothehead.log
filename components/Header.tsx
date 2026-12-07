import styles from "./Header.module.css";
import Link from "next/link";
import ThemeButton from "@/components/ThemeButton";
import RollingLink from "@/components/RollingLink";

export default function Header() {
  return (
    <header className={styles.Headeroutside}>
      <div className={styles.Headerinside}>
        <Link href="/" className={styles.Logo}>
          intothehead
          <span className={styles.Log}>.log</span>
        </Link>
        <div className={styles.Headerbox}>
          <nav className={styles.Nav}>
            <RollingLink
              href="/posts"
              text="전체글"
              className={styles.Headerallposts}
            />
            <RollingLink
              href="/memos"
              text="메모"
              className={styles.Headerallposts}
            />
            <Link href="/write" className={styles.Write} aria-label="글쓰기">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke="currentColor"
                />
                <path
                  d="m15 5 4 4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke="currentColor"
                />
              </svg>
            </Link>
            <a
              className={styles.Github}
              href="https://github.com/intothehead"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="GitHub"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M12.5 18.3333V15C12.6159 13.956 12.3166 12.9084 11.6667 12.0833C14.1667 12.0833 16.6667 10.4166 16.6667 7.49996C16.7333 6.45829 16.4417 5.43329 15.8333 4.58329C16.0667 3.62496 16.0667 2.62496 15.8333 1.66663C15.8333 1.66663 15 1.66663 13.3333 2.91663C11.1333 2.49996 8.86666 2.49996 6.66666 2.91663C4.99999 1.66663 4.16666 1.66663 4.16666 1.66663C3.91666 2.62496 3.91666 3.62496 4.16666 4.58329C3.55988 5.42986 3.26538 6.46061 3.33332 7.49996C3.33332 10.4166 5.83332 12.0833 8.33332 12.0833C8.00832 12.4916 7.76666 12.9583 7.62499 13.4583C7.48332 13.9583 7.44166 14.4833 7.49999 15V18.3333"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke="currentColor"
                />
                <path
                  d="M7.49996 15C3.74163 16.6667 3.33329 13.3334 1.66663 13.3334"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke="currentColor"
                />
              </svg>
            </a>
          </nav>
          <ThemeButton />
        </div>
      </div>
    </header>
  );
}
