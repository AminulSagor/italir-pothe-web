import Link from "next/link";

import { BlogCover } from "@/components/public/blog/blog-cover";
import { BLOG_CATEGORIES } from "@/constant/blog/blog-posts";
import type { BlogPost } from "@/types/blog/blog.type";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#E4E8E1] bg-white transition hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(18,36,10,0.12)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#276302]/40"
      href={`/blog/${post.slug}`}
    >
      <BlogCover post={post} />
      <span className="flex flex-1 flex-col p-6">
        <span className="text-sm font-bold text-[#276302]">
          {BLOG_CATEGORIES[post.category]}
        </span>
        <span className="mt-2 text-xl font-bold leading-[1.45] text-[#12240A] group-hover:text-[#276302]">
          {post.title}
        </span>
        <span className="mt-3 line-clamp-3 leading-7 text-[#55634D]">
          {post.description}
        </span>
      </span>
    </Link>
  );
}
