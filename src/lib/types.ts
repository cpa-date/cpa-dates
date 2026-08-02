export type Badge = "verified" | "vip" | null;

export type Comment = {
  id: string;
  author: string;
  rating: number; // 1-5
  date: string;
  text: string;
};

export type Profile = {
  id: string;
  name: string;
  age: number;
  location: string;
  photo: string;
  gallery: string[];
  badge: Badge;
  tagline: string;
  bio: string;
  interests: string[];
  looking_for: string;
  views: number;
  rating: number;
  reviewCount: number;
  comments: Comment[];
};

// Shape sent up from the create-profile form. Server fills in the rest
// (id, views, rating, reviewCount, comments) with sane defaults.
export type ProfileInput = {
  name: string;
  age: number;
  location: string;
  photo: string;
  gallery: string[];
  badge: Badge;
  tagline: string;
  bio: string;
  interests: string[];
  looking_for: string;
};
