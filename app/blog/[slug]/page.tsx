import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BlogCard } from "@/components/public/blog/blog-card";
import { BlogContent, headingId } from "@/components/public/blog/blog-content";
import { BlogCover } from "@/components/public/blog/blog-cover";
import {
  BlogOffer,
  BlogYouTubeLink,
} from "@/components/public/blog/blog-offer";
import { PublicPageShell } from "@/components/public/layout/public-page-shell";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  getBlogPost,
  getRelatedPosts,
} from "@/constant/blog/blog-posts";
import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getBlogPost((await params).slug);

  if (!post) return {};

  const url = `/blog/${post.slug}`;
  const image = `/images/blog/${post.slug}.jpg`;

  return {
    title: { absolute: `${post.seoTitle} | Italir Pothe` },
    description: post.description,
    keywords: null,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "bn_BD",
      siteName: PUBLIC_SITE_CONFIG.name,
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("bn-BD", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const post = getBlogPost((await params).slug);

  if (!post) notFound();

  const siteUrl = PUBLIC_SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const publisher = {
    "@type": "Organization",
    name: PUBLIC_SITE_CONFIG.name,
    url: siteUrl,
    logo: `${siteUrl}/images/italir-pothe-icon.png`,
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        image: `${siteUrl}/images/blog/${post.slug}.jpg`,
        inLanguage: "bn",
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
        author: publisher,
        publisher,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", path: "" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ].map(({ name, path }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: `${siteUrl}${path}`,
        })),
      },
    ],
  };
  const headings = post.blocks.flatMap((block, index) =>
    block.type === "heading" ? [{ id: headingId(index), text: block.text }] : [],
  );

  return (
    <PublicPageShell>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />

      <article className="bg-white pb-16 pt-8 sm:pb-24 sm:pt-12" lang="bn">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 font-semibold text-[#55634D]"
          >
            <Link className="hover:!text-[#276302]" href="/">
              Home
            </Link>
            <ChevronRight aria-hidden="true" size={16} />
            <Link className="hover:!text-[#276302]" href="/blog">
              Blog
            </Link>
          </nav>

          <h1 className="mt-6 text-balance text-3xl font-bold leading-[1.4] text-[#12240A] sm:text-5xl sm:leading-[1.35]">
            {post.title}
          </h1>
          <p className="mt-4 text-[#55634D]">
            {BLOG_CATEGORIES[post.category]} · আপডেট:{" "}
            <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-5xl px-4 sm:px-6">
          <BlogCover large post={post} />
        </div>

        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="mt-10 text-xl leading-[1.8] text-[#12240A]">
            {post.intro}
          </p>

          <details className="group mt-8 rounded-2xl bg-[#F3F5F1] p-5 sm:p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-bold text-[#12240A] [&::-webkit-details-marker]:hidden">
              এই লেখায় যা আছে
              <ChevronRight
                aria-hidden="true"
                className="transition group-open:rotate-90"
                size={22}
              />
            </summary>
            <ol className="mt-4 grid gap-2.5">
              {headings.map(({ id, text }) => (
                <li key={id}>
                  <a
                    className="text-lg leading-7 !text-[#276302] hover:underline"
                    href={`#${id}`}
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          <BlogContent blocks={post.blocks} />

          <section>
            <h2 className="mt-14 text-2xl font-bold leading-[1.4] text-[#12240A] sm:text-3xl">
              সাধারণ প্রশ্ন
            </h2>
            <dl className="mt-5 divide-y divide-[#E4E8E1] border-y border-[#E4E8E1]">
              {post.faq.map(({ question, answer }) => (
                <div className="py-5" key={question}>
                  <dt className="text-lg font-bold leading-8 text-[#12240A]">
                    {question}
                  </dt>
                  <dd className="mt-1.5 text-lg leading-[1.75] text-[#34422C]">
                    {answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <BlogOffer offer={post.offer} />
          <BlogYouTubeLink />

          {post.sources.length > 0 && (
            <section className="mt-12 text-[#55634D]">
              <h2 className="text-lg font-bold text-[#12240A]">তথ্যসূত্র</h2>
              <ul className="mt-3 grid gap-2 leading-7">
                {post.sources.map(({ label, href }) => (
                  <li key={href}>
                    <a
                      className="underline decoration-[#55634D]/40 underline-offset-4 hover:!text-[#276302]"
                      href={href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 leading-7">
                এই লেখা সাধারণ তথ্যের জন্য, আইনি পরামর্শ নয়। নিয়ম ও ফি বদলাতে
                পারে, তাই আবেদনের আগে সরকারি সাইটে মিলিয়ে নিন।
              </p>
            </section>
          )}
        </div>

        <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold leading-[1.4] text-[#12240A] sm:text-3xl">
            আরও পড়ুন
          </h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {getRelatedPosts(post).map((related) => (
              <li key={related.slug}>
                <BlogCard post={related} />
              </li>
            ))}
          </ul>
        </section>
      </article>
    </PublicPageShell>
  );
}
