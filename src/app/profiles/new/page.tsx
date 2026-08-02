import type { Metadata } from "next";
import ProfileForm from "@/components/profile-form";

export const metadata: Metadata = {
  title: "Create a profile — Amora",
  description: "Add a new profile to Amora.",
};

export default function NewProfilePage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12 sm:py-16">
      <h1 className="font-display text-3xl text-ink sm:text-4xl">
        Create a profile
      </h1>
      <p className="mt-2 max-w-xl text-sm text-ink-soft sm:text-base">
        Add the details below — your profile will show up in{" "}
        <span className="text-ink">Browse profiles</span> right after.
      </p>

      <div className="mt-8">
        <ProfileForm />
      </div>
    </div>
  );
}
