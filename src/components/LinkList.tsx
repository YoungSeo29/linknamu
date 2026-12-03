"use client";

import { useEffect, useRef, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 받기 전에는 전부 0회로 시작
  const [counts, setCounts] = useState<Counts>(() =>
    Object.fromEntries(links.map((link) => [link.id, 0])),
  );
  // 서버가 클릭 응답으로 최신 값을 준 링크 — 늦게 도착한 초기 조회 결과가 덮어쓰지 않게 기억
  const confirmedIds = useRef(new Set<string>());

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<Counts>) : Promise.reject(res.status)))
      .then((data) => {
        setCounts((prev) => {
          const next = { ...prev };
          for (const [id, count] of Object.entries(data)) {
            if (!confirmedIds.current.has(id)) next[id] = count;
          }
          return next;
        });
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        console.error("클릭 수 조회 실패:", err);
      });
    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    // 누르는 즉시 +1로 보여주고, 서버 응답이 오면 실제 값으로 맞춥니다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

    // keepalive: 같은 탭에서 페이지를 떠나도 요청이 끝까지 전송되도록
    fetch(`/api/clicks/${encodeURIComponent(id)}`, { method: "POST", keepalive: true })
      .then((res) => (res.ok ? (res.json() as Promise<{ count: number }>) : Promise.reject(res.status)))
      .then(({ count }) => {
        confirmedIds.current.add(id);
        setCounts((prev) => ({ ...prev, [id]: Math.max(prev[id] ?? 0, count) }));
      })
      .catch((err) => {
        console.error("클릭 수 저장 실패:", err);
        setCounts((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 1) - 1) }));
      });
  }

  return (
    <ul className="mt-10 flex flex-col gap-3.5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts[link.id] ?? 0} onClick={() => handleClick(link.id)} />
        </li>
      ))}
    </ul>
  );
}
