# Amora — love-profiles

A Next.js (App Router) profile-listing site. Profiles are now stored in
SQLite (`better-sqlite3`) and created through a real form with photo
uploads — no more seed/demo data.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000. The DB starts empty; create your first
profile from the "Create profile" button in the header, or at
`/profiles/new`.

## What's where

- `src/lib/db.ts` — opens/creates `data/amora.db` and the `profiles` +
  `comments` tables. Created automatically on first run.
- `src/lib/profiles.ts` — `createProfile`, `getAllProfiles`, `getProfile`,
  `deleteProfile`.
- `src/lib/upload.ts` — saves the main photo and gallery photos into
  `public/uploads/<slugified name>/`; returns the public paths that get
  stored in the DB.
- `src/lib/validate.ts` — server-side validation for the create payload.
- `src/lib/data.ts` — thin re-export of `types.ts` + `profiles.ts`, kept
  as the stable `@/lib/data` import path the rest of the app already used.
- `src/app/api/profiles/route.ts` — `GET` (list) / `POST` (create,
  `multipart/form-data` with a `photo` file and 0+ `gallery` files).
- `src/app/api/profiles/[id]/route.ts` — `GET` (one) / `DELETE`.
- `src/components/profile-form.tsx` — the create-profile form.
- `src/components/gallery-upload.tsx` — multi-file picker with thumbnail
  previews for gallery photos (file upload only, no URLs).
- `src/components/tag-input.tsx` — chip input for interests.
- `src/app/profiles/new/page.tsx` — the create-profile page.
- `src/app/page.tsx`, `src/app/profiles/page.tsx`,
  `src/app/profiles/[id]/page.tsx`, `src/app/sitemap.ts` — all read from
  the DB now instead of the old static seed array; each has an empty-state
  UI for when there are zero profiles yet.

`views`, `rating`, `reviewCount`, and `comments` aren't in the form — they
default to `0` / `[]` on creation (no comment/rating creation UI exists
yet).

## Notes

- Data lives in `data/amora.db`, uploaded photos in `public/uploads/` —
  both gitignored. Delete them to reset to empty.
- `better-sqlite3` is a native addon, marked as `serverExternalPackages`
  in `next.config.ts`.
