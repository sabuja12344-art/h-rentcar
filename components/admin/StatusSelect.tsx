"use client";

import { useRef } from "react";

const STATUS_OPTIONS = [
  { value: "NEW", label: "신규", bg: "#eff6ff", color: "#2563eb" },
  { value: "IN_PROGRESS", label: "상담중", bg: "#fefce8", color: "#ca8a04" },
  { value: "DONE", label: "완료", bg: "#f0fdf4", color: "#16a34a" },
];

type Props = {
  action: (fd: FormData) => Promise<void>;
  currentValue: string;
};

export function StatusSelect({ action, currentValue }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const current = STATUS_OPTIONS.find(s => s.value === currentValue) ?? STATUS_OPTIONS[0];

  return (
    <form ref={formRef} action={action}>
      <select
        name="status"
        defaultValue={currentValue}
        onChange={() => formRef.current?.requestSubmit()}
        style={{ padding: "5px 10px", borderRadius: "8px", fontSize: "13px", fontWeight: 600, border: "1px solid #e2e8f0", cursor: "pointer", background: current.bg, color: current.color, outline: "none" }}
      >
        {STATUS_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
      </select>
    </form>
  );
}
