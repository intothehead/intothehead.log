"use server";
import { repoContentsUrl } from "@/lib/github";

export async function deleteMemo(id: string, password: string) {
  if (password !== process.env.WRITE_PASSWORD) {
    return { ok: false, message: "비밀번호가 틀렸어요." };
  }
  if (!/^\d{4}-\d{2}-\d{2}-\d{6}$/.test(id)) {
    return { ok: false, message: "지울 메모를 찾지 못했어요." };
  }

  const headers = { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` };
  const memoUrl = `${repoContentsUrl}/content/memos/${id}.json`;
  const existing = await fetch(memoUrl, { headers, cache: "no-store" });
  if (existing.status === 404) {
    return { ok: true, message: "" };
  }
  if (!existing.ok) {
    return {
      ok: false,
      message: `메모를 확인하지 못했어요. (${existing.status})`,
    };
  }

  const { sha } = await existing.json();
  const response = await fetch(memoUrl, {
    method: "DELETE",
    headers,
    body: JSON.stringify({
      message: `메모 삭제: ${id}`,
      sha,
      branch: "main",
    }),
  });
  if (!response.ok) {
    return {
      ok: false,
      message: `메모를 지우지 못했어요. (${response.status})`,
    };
  }
  return { ok: true, message: "" };
}
