"use client";

import { Link2 } from "lucide-react";

interface UrlInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

export default function UrlInput({ value, onChange, onSubmit, disabled }: UrlInputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="media-url" className="text-sm font-medium text-slate-700 dark:text-slate-200">
        Paste your media URL
      </label>
      <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 focus-within:border-brand-600 focus-within:ring-1 focus-within:ring-brand-600 dark:border-slate-700 dark:bg-slate-900">
        <Link2 className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        <input
          id="media-url"
          type="url"
          inputMode="url"
          placeholder="https://example.com/media/..."
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onSubmit();
          }}
          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 disabled:opacity-60"
        />
      </div>
    </div>
  );
}
