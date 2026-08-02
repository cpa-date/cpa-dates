"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import TagInput from "./tag-input";
import GalleryUpload from "./gallery-upload";
import type { Badge } from "@/lib/types";

type FieldErrors = Record<string, string>;

const lookingForOptions = [
  "A committed, long-term relationship",
  "Marriage-minded connection",
  "Someone to build a future with",
  "A serious relationship, no games",
];

const initialState = {
  name: "",
  age: "",
  location: "",
  badge: "" as "" | Badge,
  tagline: "",
  bio: "",
  looking_for: lookingForOptions[0],
};

export default function ProfileForm() {
  const router = useRouter();
  const [form, setForm] = useState(initialState);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [interests, setInterests] = useState<string[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  function update<K extends keyof typeof initialState>(
    key: K,
    value: (typeof initialState)[K]
  ) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setPhotoFile(file);
    setPhotoPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return file ? URL.createObjectURL(file) : null;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!photoFile) {
      setErrors((prev) => ({ ...prev, photo: "A photo is required" }));
      return;
    }

    setSubmitting(true);
    setErrors({});
    setSuccessId(null);

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("age", form.age);
    fd.append("location", form.location);
    fd.append("photo", photoFile);
    galleryFiles.forEach((file) => fd.append("gallery", file));
    fd.append("badge", form.badge ?? "");
    fd.append("tagline", form.tagline);
    fd.append("bio", form.bio);
    fd.append("interests", JSON.stringify(interests));
    fd.append("looking_for", form.looking_for);

    try {
      const res = await fetch("/api/profiles", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();

      if (!res.ok) {
        const fieldErrors: FieldErrors = {};
        for (const err of data.errors ?? []) {
          fieldErrors[err.field] = err.message;
        }
        setErrors(fieldErrors);
        return;
      }

      setSuccessId(data.profile.id);
      router.push(`/profiles/${data.profile.id}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-7 rounded-xl border border-border bg-surface p-6 sm:p-8"
    >
      {successId && (
        <div className="rounded-xl border border-verified-tint bg-verified-tint px-4 py-3 text-sm text-verified">
          Profile created — redirecting…
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name} required>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={inputClass(!!errors.name)}
            placeholder="e.g. Amara Chowdhury"
          />
        </Field>

        <Field label="Age" error={errors.age} required>
          <input
            type="number"
            min={18}
            max={100}
            value={form.age}
            onChange={(e) => update("age", e.target.value)}
            className={inputClass(!!errors.age)}
            placeholder="e.g. 28"
          />
        </Field>

        <Field label="Location" error={errors.location} required>
          <input
            type="text"
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            className={inputClass(!!errors.location)}
            placeholder="e.g. Dhaka, Bangladesh"
          />
        </Field>

        <Field label="Badge">
          <select
            value={form.badge ?? ""}
            onChange={(e) => update("badge", (e.target.value || "") as "" | Badge)}
            className={inputClass(false)}
          >
            <option value="">None</option>
            <option value="verified">Verified</option>
            <option value="vip">VIP</option>
          </select>
        </Field>
      </div>

      <Field label="Profile photo" error={errors.photo} required>
        <div className="flex items-center gap-4">
          {photoPreview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photoPreview}
              alt="Preview"
              className="h-20 w-20 rounded-xl border border-border object-cover"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-dashed border-border-strong bg-rose-tint text-xs text-ink-soft">
              No photo
            </div>
          )}
          <button
            type="button"
            onClick={() => photoInputRef.current?.click()}
            className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-border-strong"
          >
            {photoFile ? "Change photo" : "Upload photo"}
          </button>
          <input
            ref={photoInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handlePhotoChange}
            className="hidden"
          />
        </div>
        <p className="mt-1.5 text-xs text-ink-soft">
          JPG, PNG, WEBP, or GIF, up to 5MB. Saved into a folder named after
          the profile.
        </p>
      </Field>

      <GalleryUpload
        label="Gallery photos"
        files={galleryFiles}
        onChange={setGalleryFiles}
        helperText="Optional — add up to 8 extra photos for the profile gallery."
      />

      <Field label="Tagline" error={errors.tagline} required>
        <input
          type="text"
          value={form.tagline}
          onChange={(e) => update("tagline", e.target.value)}
          className={inputClass(!!errors.tagline)}
          placeholder="A short one-line hook shown on the card"
        />
      </Field>

      <Field label="Bio" error={errors.bio} required>
        <textarea
          value={form.bio}
          onChange={(e) => update("bio", e.target.value)}
          rows={5}
          className={inputClass(!!errors.bio)}
          placeholder="A few sentences about them"
        />
      </Field>

      <TagInput
        label="Interests"
        values={interests}
        onChange={setInterests}
        placeholder="e.g. Travel, press Enter"
        helperText="Add at least one interest."
        error={errors.interests}
      />

      <Field label="Looking for" error={errors.looking_for} required>
        <select
          value={form.looking_for}
          onChange={(e) => update("looking_for", e.target.value)}
          className={inputClass(!!errors.looking_for)}
        >
          {lookingForOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </Field>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-rose px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Saving…" : "Create profile"}
        </button>
      </div>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 outline-none focus:border-rose ${
    hasError ? "border-rose-deep" : "border-border"
  }`;
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && <span className="text-rose-deep"> *</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-rose-deep">{error}</p>}
    </div>
  );
}
