import Database from "better-sqlite3";
import path from "node:path";
import fs from "node:fs";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "amora.db");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Reuse a single connection across hot reloads in dev.
declare global {
  // eslint-disable-next-line no-var
  var __amoraDb: Database.Database | undefined;
}

export const db = global.__amoraDb ?? new Database(DB_PATH);
if (process.env.NODE_ENV !== "production") {
  global.__amoraDb = db;
}

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS profiles (
    id           TEXT PRIMARY KEY,
    name         TEXT NOT NULL,
    age          INTEGER NOT NULL,
    location     TEXT NOT NULL,
    photo        TEXT NOT NULL,
    gallery      TEXT NOT NULL DEFAULT '[]', -- JSON string[]
    badge        TEXT,                       -- 'verified' | 'vip' | NULL
    tagline      TEXT NOT NULL,
    bio          TEXT NOT NULL,
    interests    TEXT NOT NULL DEFAULT '[]', -- JSON string[]
    looking_for  TEXT NOT NULL,
    views        INTEGER NOT NULL DEFAULT 0,
    rating       REAL NOT NULL DEFAULT 0,
    review_count INTEGER NOT NULL DEFAULT 0,
    created_at   TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS comments (
    id         TEXT PRIMARY KEY,
    profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    author     TEXT NOT NULL,
    rating     INTEGER NOT NULL,
    date       TEXT NOT NULL,
    text       TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_comments_profile_id ON comments(profile_id);
`);
