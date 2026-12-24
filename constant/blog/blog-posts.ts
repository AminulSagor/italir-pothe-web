import { JOB_POSTS } from "@/constant/blog/job-posts";
import { LANGUAGE_POSTS } from "@/constant/blog/language-posts";
import { PRACTICE_POSTS } from "@/constant/blog/practice-posts";
import { VISA_POSTS } from "@/constant/blog/visa-posts";
import { WORK_POSTS } from "@/constant/blog/work-posts";
import type { BlogCategory, BlogPost } from "@/types/blog/blog.type";

export const BLOG_POSTS: BlogPost[] = [
  ...WORK_POSTS,
  ...VISA_POSTS,
  ...JOB_POSTS,
  ...LANGUAGE_POSTS,
  ...PRACTICE_POSTS,
];

export const BLOG_CATEGORIES: Record<BlogCategory, string> = {
  visa: "ভিসা ও ইতালি যাওয়া",
  work: "চাকরি ও ইতালির জীবন",
  language: "ভাষা ও পরীক্ষা",
};

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

/** Three posts to read next, from the same category first. */
export function getRelatedPosts(post: BlogPost): BlogPost[] {
  const others = BLOG_POSTS.filter((item) => item.slug !== post.slug);

  return [
    ...others.filter((item) => item.category === post.category),
    ...others.filter((item) => item.category !== post.category),
  ].slice(0, 3);
}
