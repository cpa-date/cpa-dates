// Demo/seed profiles have been removed — profiles now live in SQLite and
// are created through the /profiles/new form. This file stays as the
// stable import path (`@/lib/data`) that the rest of the app already uses.
export type { Badge, Comment, Profile } from "./types";
export { getAllProfiles, getProfile } from "./profiles";
