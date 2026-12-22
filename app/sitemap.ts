import type { MetadataRoute } from "next";

import { BLOG_POSTS } from "@/constant/blog/blog-posts";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://italirpothe.com"
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/courses",
    "/books",
    "/webinars",
    "/blog",
    "/about",
    "/app",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/account-deletion",
  ];

  const pages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const posts: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...pages, ...posts];
}
