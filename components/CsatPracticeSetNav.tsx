"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { practiceSets, type PracticeSetId } from "@/lib/csat-math-practice";
import { practiceProgressKey, practiceProgressLabel, practiceProgressChanged } from "@/lib/csat-practice-progress";

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(practiceProgressChanged, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(practiceProgressChanged, notify);
  };
}

function SetLink({ id, current }: { id: PracticeSetId; current: boolean }) {
  const status = useSyncExternalStore(subscribe, () => {
    try {
      return practiceProgressLabel(id, window.localStorage.getItem(practiceProgressKey(id)));
    } catch {
      return "저장 기록 확인 불가";
    }
  }, () => "");
  return <Link aria-current={current ? "page" : undefined}
    className="min-w-0 rounded-xl border border-line px-4 py-3 font-bold aria-[current=page]:bg-ink aria-[current=page]:text-white"
    href={id === "01" ? "/practice/csat-math" : "/practice/csat-math/2"}>
    {Number(id)}회
    <span className="block min-h-5 text-sm font-medium">{status}</span>
  </Link>;
}

export function CsatPracticeSetNav({ setId }: { setId: PracticeSetId }) {
  return <nav aria-label="모의고사 회차" className="grid grid-cols-2 gap-3">
    {(Object.keys(practiceSets) as PracticeSetId[]).map(id => <SetLink key={id} id={id} current={id === setId} />)}
  </nav>;
}
