"use client";

import { useState } from "react";

export function PrintPracticeButton() {
  const [withSolutions, setWithSolutions] = useState(false);
  return <div className="flex flex-wrap items-center gap-3">
    <button type="button" onClick={() => window.print()}
      className="min-h-11 rounded-xl border border-line bg-white px-4 py-2 font-bold text-ink">
      {withSolutions ? "이 회차 정답·해설지 인쇄" : "이 회차 문제지 인쇄"}
    </button>
    <label className="flex min-h-11 items-center gap-2 text-sm font-bold">
      <input className="csat-print-solutions" type="checkbox" checked={withSolutions}
        onChange={event => setWithSolutions(event.target.checked)} />
      정답·해설지로 전환
    </label>
  </div>;
}
