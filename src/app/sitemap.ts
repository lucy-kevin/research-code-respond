import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://researchcoderespond.org").replace(/\/+$/, "");

const STATIC_PATHS = [
  "/",
  "/academy",
  "/pillars",
  "/team",
  "/events",
  "/partner",
  "/contact",
  "/blog",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const now = new Date();
  return [
    ...STATIC_PATHS.map((path) => ({
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      lastModified: now,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.published_at),
    })),
  ];
}
