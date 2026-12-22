import type { Metadata } from "next";
import {
  ArrowUpRight,
  BookOpen,
  Mail,
  Megaphone,
  Presentation,
  UsersRound,
} from "lucide-react";

import { ContactForm } from "@/components/public/contact/contact-form";
import { PublicPageShell } from "@/components/public/layout/public-page-shell";
import { PageHero } from "@/components/public/shared/page-hero";
import { WhatsAppLink } from "@/components/public/shared/whatsapp-link";
import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";

export const metadata: Metadata = {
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
    description: "ছাপা বই নিয়ে প্রশ্ন।",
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
    description: "নতুন খবর, শেখার কনটেন্ট ও ইভেন্টের জন্য আমাদের পেজ ফলো করুন।",
    href: PUBLIC_SITE_CONFIG.facebookPageUrl,
    linkLabel: "Visit Facebook Page",
    icon: Megaphone,
  },
  {
    title: "Facebook Community",
    description: "অন্য শিক্ষার্থীদের সঙ্গে প্রশ্ন ও লেসন নিয়ে কথা বলুন।",
    href: PUBLIC_SITE_CONFIG.facebookGroupUrl,
    linkLabel: "Join Facebook Group",
    icon: UsersRound,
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

        <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#276302]">
              Connect with us
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-[#12240A] sm:text-4xl">
              Follow updates and join the community
            </h2>

            <p className="mt-4 leading-7 text-[#55634D]" lang="bn">
              নতুন খবরের জন্য Facebook পেজ ফলো করুন, আর প্রশ্ন ও আলোচনার জন্য
              গ্রুপে যোগ দিন।
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {socialLinks.map(
              ({ title, description, href, linkLabel, icon: Icon }) => (
                <article
                  key={title}
                  className="group rounded-[1.75rem] border border-[#E4E8E1] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-7"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#E9ECE6] text-[#276302]">
                    <Icon aria-hidden="true" size={23} />
                  </span>

                  <h3 className="mt-5 text-xl font-black text-[#12240A]">
                    {title}
                  </h3>

                  <p className="mt-3 leading-7 text-[#55634D]" lang="bn">
                    {description}
                  </p>

                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 font-bold text-[#276302] underline-offset-4 transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#276302] focus-visible:ring-offset-4"
                  >
                    {linkLabel}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      size={18}
                    />
                  </a>
                </article>
              ),
            )}
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
