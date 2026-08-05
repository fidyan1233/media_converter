"use client";

import { QUALITIES, kindForFormat } from "@/constants/formats";

interface QualitySelectorProps {
  format: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function QualitySelector({ format, value, onChange, disabled }: QualitySelectorProps) {
  const options = QUALITIES[kindForFormat(format)];

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="quality-select" className="text-sm font-medium text-slate-700 dark:text-slate-200">
        Quality
      </label>
      <select
        id="quality-select"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900"
      >
        {options.map((q) => (
          <option key={q.id} value={q.id}>
            {q.label}
          </option>
        ))}
      </select>
    </div>
  );
}
