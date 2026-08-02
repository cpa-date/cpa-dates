"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, X } from "lucide-react";

const MAX_FILES = 8;

type Props = {
  label: string;
  files: File[];
  onChange: (files: File[]) => void;
  helperText?: string;
  error?: string;
};

export default function GalleryUpload({
  label,
  files,
  onChange,
  helperText,
  error,
}: Props) {
  const [previews, setPreviews] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [files]);

  function handleSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    if (picked.length === 0) return;
    const merged = [...files, ...picked].slice(0, MAX_FILES);
    onChange(merged);
    if (inputRef.current) inputRef.current.value = "";
  }

  function removeAt(index: number) {
    onChange(files.filter((_, i) => i !== index));
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>

      <div className="flex flex-wrap gap-3">
        {previews.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <div
            key={i}
            className="relative h-20 w-20 overflow-hidden rounded-xl border border-border bg-rose-tint"
          >
            <img
              src={src}
              alt={`Gallery photo ${i + 1}`}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => removeAt(i)}
              aria-label={`Remove gallery photo ${i + 1}`}
              className="absolute right-1 top-1 rounded-full bg-ink/70 p-0.5 text-white hover:bg-ink"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}

        {files.length < MAX_FILES && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className={`flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-xl border border-dashed text-ink-soft hover:border-rose hover:text-rose ${
              error ? "border-rose-deep" : "border-border-strong"
            }`}
          >
            <Plus className="h-5 w-5" />
            <span className="text-[11px]">Add photo</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple
        onChange={handleSelect}
        className="hidden"
      />

      {helperText && !error && (
        <p className="mt-1.5 text-xs text-ink-soft">{helperText}</p>
      )}
      {error && <p className="mt-1.5 text-xs text-rose-deep">{error}</p>}
    </div>
  );
}
