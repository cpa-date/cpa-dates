"use client";

import { useState } from "react";
import { X } from "lucide-react";

type Props = {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  helperText?: string;
  error?: string;
};

export default function TagInput({
  label,
  values,
  onChange,
  placeholder,
  helperText,
  error,
}: Props) {
  const [draft, setDraft] = useState("");

  function commitDraft() {
    const trimmed = draft.trim();
    if (!trimmed) return;
    if (!values.includes(trimmed)) {
      onChange([...values, trimmed]);
    }
    setDraft("");
  }

  function removeAt(index: number) {
    onChange(values.filter((_, i) => i !== index));
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <div
        className={`flex flex-wrap gap-1.5 rounded-xl border bg-surface px-3 py-2.5 focus-within:border-rose ${
          error ? "border-rose-deep" : "border-border"
        }`}
      >
        {values.map((v, i) => (
          <span
            key={`${v}-${i}`}
            className="inline-flex items-center gap-1 rounded-full bg-rose-tint px-3 py-1 text-sm text-ink"
          >
            {v}
            <button
              type="button"
              onClick={() => removeAt(i)}
              aria-label={`Remove ${v}`}
              className="text-ink-soft hover:text-ink"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              commitDraft();
            } else if (e.key === "Backspace" && draft === "" && values.length > 0) {
              removeAt(values.length - 1);
            }
          }}
          onBlur={commitDraft}
          placeholder={placeholder}
          className="min-w-[140px] flex-1 py-1 text-sm text-ink outline-none placeholder:text-ink-soft/70"
        />
      </div>
      {helperText && !error && (
        <p className="mt-1.5 text-xs text-ink-soft">{helperText}</p>
      )}
      {error && <p className="mt-1.5 text-xs text-rose-deep">{error}</p>}
    </div>
  );
}
