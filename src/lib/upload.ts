import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const UPLOADS_ROOT = path.join(process.cwd(), "public", "uploads");

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

const MAX_BYTES = 5 * 1024 * 1024; // 5MB
const MAX_GALLERY_FILES = 8;

// "Rafiul Islam" -> "rafiul-islam" — safe to use as a folder name.
function slugifyName(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "unnamed";
}

function assertValidImage(file: File) {
  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    throw new Error("Only JPG, PNG, WEBP, or GIF images are allowed");
  }
  if (file.size === 0) {
    throw new Error("An uploaded file is empty");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Each photo must be 5MB or smaller");
  }
  return ext;
}

async function writeImage(file: File, dir: string): Promise<string> {
  const ext = assertValidImage(file);
  await fs.mkdir(dir, { recursive: true });
  const filename = `${Date.now()}-${randomUUID().slice(0, 8)}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(dir, filename), buffer);
  return filename;
}

/**
 * Saves the main profile photo under public/uploads/<slugified name>/
 * and returns the public path to store in the database.
 */
export async function saveUploadedPhoto(
  file: File,
  userName: string
): Promise<string> {
  const folder = slugifyName(userName);
  const dir = path.join(UPLOADS_ROOT, folder);
  const filename = await writeImage(file, dir);
  return `/uploads/${folder}/${filename}`;
}

/**
 * Saves one or more gallery photos under the same public/uploads/<name>/
 * folder as the main photo, and returns their public paths in order.
 */
export async function saveUploadedGallery(
  files: File[],
  userName: string
): Promise<string[]> {
  if (files.length > MAX_GALLERY_FILES) {
    throw new Error(`You can upload up to ${MAX_GALLERY_FILES} gallery photos`);
  }
  const folder = slugifyName(userName);
  const dir = path.join(UPLOADS_ROOT, folder);

  const paths: string[] = [];
  for (const file of files) {
    const filename = await writeImage(file, dir);
    paths.push(`/uploads/${folder}/${filename}`);
  }
  return paths;
}
