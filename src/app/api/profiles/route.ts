import { NextRequest, NextResponse } from "next/server";
import { createProfile, getAllProfiles } from "@/lib/profiles";
import { validateProfileInput } from "@/lib/validate";
import { saveUploadedPhoto, saveUploadedGallery } from "@/lib/upload";

export async function GET() {
  const profiles = getAllProfiles();
  return NextResponse.json({ profiles });
}

export async function POST(req: NextRequest) {
  const contentType = req.headers.get("content-type") || "";
  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json(
      { errors: [{ field: "_", message: "Expected multipart/form-data (file upload)" }] },
      { status: 400 }
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { errors: [{ field: "_", message: "Could not read form data" }] },
      { status: 400 }
    );
  }

  const name = (formData.get("name") as string) ?? "";
  const photoFile = formData.get("photo");
  const galleryFiles = formData
    .getAll("gallery")
    .filter((f): f is File => f instanceof File && f.size > 0);

  if (!(photoFile instanceof File) || photoFile.size === 0) {
    return NextResponse.json(
      { errors: [{ field: "photo", message: "A photo is required" }] },
      { status: 422 }
    );
  }

  let photoPath: string;
  let galleryPaths: string[];
  try {
    // Both saved under public/uploads/<slugified name>/... — these are
    // the paths that get stored in the profiles table.
    photoPath = await saveUploadedPhoto(photoFile, name);
    galleryPaths = await saveUploadedGallery(galleryFiles, name);
  } catch (err) {
    return NextResponse.json(
      { errors: [{ field: "photo", message: (err as Error).message }] },
      { status: 422 }
    );
  }

  let interests: unknown = [];
  try {
    interests = JSON.parse((formData.get("interests") as string) || "[]");
  } catch {
    return NextResponse.json(
      { errors: [{ field: "_", message: "interests must be a JSON array" }] },
      { status: 400 }
    );
  }

  const rawBody = {
    name,
    age: formData.get("age"),
    location: formData.get("location"),
    photo: photoPath,
    gallery: galleryPaths,
    badge: formData.get("badge") || null,
    tagline: formData.get("tagline"),
    bio: formData.get("bio"),
    interests,
    looking_for: formData.get("looking_for"),
  };

  const { value, errors } = validateProfileInput(rawBody);
  if (errors.length > 0 || !value) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const profile = createProfile(value);
  return NextResponse.json({ profile }, { status: 201 });
}
