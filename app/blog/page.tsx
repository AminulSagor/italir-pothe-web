import type { Metadata } from "next";

import { BlogCard } from "@/components/public/blog/blog-card";
import { BlogPromo } from "@/components/public/blog/blog-offer";
import { PublicPageShell } from "@/components/public/layout/public-page-shell";
import { PageHero } from "@/components/public/shared/page-hero";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/constant/blog/blog-posts";
import type { BlogCategory } from "@/types/blog/blog.type";

const title = "ব্লগ: ইতালি যাওয়া ও ইতালিয়ান ভাষা শেখার গাইড";
const description =
  "ইতালি কাজের ভিসা, খরচ, বেতন, Europass CV, ইতালিয়ান ভাষা শিক্ষা ও CILS A2 পরীক্ষার সহজ বাংলা গাইড।";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog", locale: "bn_BD" },
};

const sections = Object.entries(BLOG_CATEGORIES) as [BlogCategory, string][];

export default function BlogPage() {
  return (
    <PublicPageShell>
      <div lang="bn">
        <PageHero
          description="ইতালি যাওয়া, কাজ আর ভাষা শেখা নিয়ে আপনার প্রশ্নের সহজ উত্তর।"
          eyebrow="Blog"
          title="ইতালির পথে দরকারি সব গাইড"
        />

        {sections.map(([category, label]) => (
          <section
            className="bg-white pt-14 sm:pt-20"
            key={category}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold leading-[1.35] text-[#12240A] sm:text-4xl">
                {label}
              </h2>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {BLOG_POSTS.filter((post) => post.category === category).map(
                  (post) => (
                    <li key={post.slug}>
                      <BlogCard post={post} />
                    </li>
                  ),
                )}
              </ul>
            </div>
          </section>
        ))}

        <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
          <div className="grid gap-x-6 lg:grid-cols-2">
            <BlogPromo offer="pdf" />
            <BlogPromo offer="cv" />
          </div>
        </div>
      </div>
    </PublicPageShell>
  );
}
