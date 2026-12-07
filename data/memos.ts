export const memoColors = [
  { value: "yellow", name: "노랑" },
  { value: "pink", name: "분홍" },
  { value: "green", name: "초록" },
  { value: "blue", name: "파랑" },
  { value: "purple", name: "보라" },
] as const;

export type MemoColor = (typeof memoColors)[number]["value"];

export type Memo = {
  id: string;
  title: string;
  content: string;
  tags: string[];
  color: MemoColor;
  date: string;
  time: string;
};
