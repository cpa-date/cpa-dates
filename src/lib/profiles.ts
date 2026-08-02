import { randomUUID } from "node:crypto";
import { db } from "./db";
import type { Profile, ProfileInput, Comment } from "./types";

type ProfileRow = {
  id: string;
  name: string;
  age: number;
  location: string;
  photo: string;
  gallery: string;
  badge: string | null;
  tagline: string;
  bio: string;
  interests: string;
  looking_for: string;
  views: number;
  rating: number;
  review_count: number;
  created_at: string;
};

type CommentRow = {
  id: string;
  profile_id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
};

function rowToProfile(row: ProfileRow, comments: Comment[]): Profile {
  return {
    id: row.id,
    name: row.name,
    age: row.age,
    location: row.location,
    photo: row.photo,
    gallery: JSON.parse(row.gallery),
    badge: (row.badge as Profile["badge"]) ?? null,
    tagline: row.tagline,
    bio: row.bio,
    interests: JSON.parse(row.interests),
    looking_for: row.looking_for,
    views: row.views,
    rating: row.rating,
    reviewCount: row.review_count,
    comments,
  };
}

const commentsForProfileStmt = db.prepare<{ profileId: string }, CommentRow>(
  `SELECT * FROM comments WHERE profile_id = @profileId ORDER BY rowid ASC`
);

function getCommentsFor(profileId: string): Comment[] {
  const rows = commentsForProfileStmt.all({ profileId }) as CommentRow[];
  return rows.map((r) => ({
    id: r.id,
    author: r.author,
    rating: r.rating,
    date: r.date,
    text: r.text,
  }));
}

export function createProfile(input: ProfileInput): Profile {
  const id = randomUUID();

  const stmt = db.prepare(`
    INSERT INTO profiles (
      id, name, age, location, photo, gallery, badge,
      tagline, bio, interests, looking_for, views, rating, review_count
    ) VALUES (
      @id, @name, @age, @location, @photo, @gallery, @badge,
      @tagline, @bio, @interests, @looking_for, 0, 0, 0
    )
  `);

  stmt.run({
    id,
    name: input.name,
    age: input.age,
    location: input.location,
    photo: input.photo,
    gallery: JSON.stringify(input.gallery ?? []),
    badge: input.badge ?? null,
    tagline: input.tagline,
    bio: input.bio,
    interests: JSON.stringify(input.interests ?? []),
    looking_for: input.looking_for,
  });

  return getProfile(id) as Profile;
}

export function getProfile(id: string): Profile | undefined {
  const row = db
    .prepare(`SELECT * FROM profiles WHERE id = ?`)
    .get(id) as ProfileRow | undefined;
  if (!row) return undefined;
  return rowToProfile(row, getCommentsFor(row.id));
}

export function getAllProfiles(): Profile[] {
  const rows = db
    .prepare(`SELECT * FROM profiles ORDER BY created_at DESC`)
    .all() as ProfileRow[];
  return rows.map((row) => rowToProfile(row, getCommentsFor(row.id)));
}

export function deleteProfile(id: string): boolean {
  const result = db.prepare(`DELETE FROM profiles WHERE id = ?`).run(id);
  return result.changes > 0;
}
