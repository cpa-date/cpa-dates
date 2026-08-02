import type { ProfileInput } from "./types";

export type ValidationError = { field: string; message: string };

export function validateProfileInput(body: unknown): {
  value?: ProfileInput;
  errors: ValidationError[];
} {
  const errors: ValidationError[] = [];

  if (typeof body !== "object" || body === null) {
    return { errors: [{ field: "_", message: "Invalid request body" }] };
  }

  const b = body as Record<string, unknown>;

  const name = typeof b.name === "string" ? b.name.trim() : "";
  if (!name) errors.push({ field: "name", message: "Name is required" });

  const age = Number(b.age);
  if (!Number.isInteger(age) || age < 18 || age > 100) {
    errors.push({ field: "age", message: "Age must be a whole number between 18 and 100" });
  }

  const location = typeof b.location === "string" ? b.location.trim() : "";
  if (!location) errors.push({ field: "location", message: "Location is required" });

  const photo = typeof b.photo === "string" ? b.photo.trim() : "";
  if (!photo) errors.push({ field: "photo", message: "A photo is required" });

  const gallery = Array.isArray(b.gallery)
    ? (b.gallery.filter((g) => typeof g === "string" && g.trim()) as string[])
    : [];

  const badgeRaw = b.badge;
  const badge =
    badgeRaw === "verified" || badgeRaw === "vip" ? badgeRaw : null;

  const tagline = typeof b.tagline === "string" ? b.tagline.trim() : "";
  if (!tagline) errors.push({ field: "tagline", message: "Tagline is required" });

  const bio = typeof b.bio === "string" ? b.bio.trim() : "";
  if (!bio) errors.push({ field: "bio", message: "Bio is required" });
  if (bio && bio.length > 2000) {
    errors.push({ field: "bio", message: "Bio must be under 2000 characters" });
  }

  const interests = Array.isArray(b.interests)
    ? (b.interests.filter((i) => typeof i === "string" && i.trim()) as string[])
    : [];
  if (interests.length === 0) {
    errors.push({ field: "interests", message: "Add at least one interest" });
  }

  const looking_for = typeof b.looking_for === "string" ? b.looking_for.trim() : "";
  if (!looking_for) {
    errors.push({ field: "looking_for", message: "Looking for is required" });
  }

  if (errors.length > 0) return { errors };

  return {
    errors: [],
    value: {
      name,
      age,
      location,
      photo,
      gallery,
      badge,
      tagline,
      bio,
      interests,
      looking_for,
    },
  };
}
