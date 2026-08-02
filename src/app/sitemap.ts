import type { MetadataRoute } from "next";
import { getAllProfiles } from "@/lib/data";

const BASE_URL = "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/profiles", "/profiles/new"].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  const profileRoutes = getAllProfiles().map((p) => ({
    url: `${BASE_URL}/profiles/${p.id}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...profileRoutes];
}
