"use client";

import { FORMATS } from "@/constants/formats";

interface FormatSelectorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function FormatSelector({ value, onChange, disabled }: FormatSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="format-select" className="text-sm font-medium text-slate-700 dark:text-slate-200">
        Format
      </label>
      <select
        id="format-select"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900"
      >
        {FORMATS.map((f) => (
          <option key={f.id} value={f.id}>
            {f.label}
          </option>
        ))}
      </select>
    </div>
  );
}
