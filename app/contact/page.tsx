import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, Mail, Presentation } from "lucide-react";

import { ContactForm } from "@/components/public/contact/contact-form";
import { PublicPageShell } from "@/components/public/layout/public-page-shell";
import { FacebookIcon } from "@/components/public/shared/facebook-icon";
import { PageHero } from "@/components/public/shared/page-hero";
import { WhatsAppLink } from "@/components/public/shared/whatsapp-link";
import { YouTubeIcon } from "@/components/public/shared/youtube-icon";
import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Contact Italir Pothe for course, book, webinar or business enquiries.",
};

const enquiryTypes = [
  {
    title: "Courses & app",
    description: "কোর্স বা মোবাইল অ্যাপ নিয়ে প্রশ্ন।",
    icon: Mail,
  },
  {
    title: "Books",
    description: "বই নিয়ে প্রশ্ন।",
    icon: BookOpen,
  },
  {
    title: "Webinars",
    description: "অনলাইন লাইভ সেশন নিয়ে প্রশ্ন।",
    icon: Presentation,
  },
] as const;

const socialLinks = [
  {
    title: "Facebook Page",
    description: "নতুন খবর ও শেখার কনটেন্ট দেখুন।",
    href: PUBLIC_SITE_CONFIG.facebookPageUrl,
    icon: FacebookIcon,
    iconColor: "text-[#1877F2]",
  },
  {
    title: "YouTube Channel",
    description: "ইতালিয়ান শেখার ভিডিও দেখুন।",
    href: PUBLIC_SITE_CONFIG.youtubeUrl,
    icon: YouTubeIcon,
    iconColor: "text-[#E62117]",
  },
] as const;

export default function ContactPage() {
  return (
    <PublicPageShell>
      <PageHero
        description="কোর্স, বই, ওয়েবিনার বা ব্যবসায়িক যেকোনো বিষয়ে আমাদের সঙ্গে যোগাযোগ করুন।"
        eyebrow="Contact Italir Pothe"
        title="আমরা কীভাবে সাহায্য করতে পারি?"
      />

      <section className="bg-[#F3F5F1] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <div className="rounded-[2rem] bg-[#12240A] p-7 text-white sm:p-8">
              <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#C9D6C1]">
                WhatsApp &amp; email
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em]">
                Talk to our team
              </h2>

              <p className="mt-4 leading-7 text-white/65" lang="bn">
                আপনার প্রশ্ন WhatsApp বা ইমেইলে লিখুন।
              </p>

              <WhatsAppLink className="mt-6" onDark />

              <a
                href={`mailto:${PUBLIC_SITE_CONFIG.contactEmail}`}
                className="mt-6 inline-flex break-all text-lg font-black text-[#C9D6C1] underline-offset-4 transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9D6C1] focus-visible:ring-offset-4 focus-visible:ring-offset-[#12240A]"
              >
                {PUBLIC_SITE_CONFIG.contactEmail}
              </a>
            </div>

            <div className="mt-5 space-y-4">
              {enquiryTypes.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="flex gap-4 rounded-2xl border border-[#E4E8E1] bg-white p-5"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#E9ECE6] text-[#276302]">
                    <Icon aria-hidden="true" size={21} />
                  </span>

                  <div>
                    <h3 className="font-black text-[#12240A]">{title}</h3>

                    <p
                      className="mt-1 text-sm leading-6 text-[#55634D]"
                      lang="bn"
                    >
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>

        <div className="mx-auto mt-8 grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {socialLinks.map(
            ({ title, description, href, icon: Icon, iconColor }) => (
              <a
                className="group flex items-center gap-5 rounded-3xl border border-[#E4E8E1] bg-white p-6 transition hover:border-[#276302] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#276302] focus-visible:ring-offset-2"
                href={href}
                key={title}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon className={`size-10 shrink-0 ${iconColor}`} />
                <span className="min-w-0 flex-1">
                  <span className="block text-xl font-extrabold text-[#12240A]">
                    {title}
                  </span>
                  <span className="mt-1 block text-[#55634D]" lang="bn">
                    {description}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="shrink-0 text-[#276302] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  size={22}
                />
              </a>
            ),
          )}
        </div>
      </section>
    </PublicPageShell>
  );
}
