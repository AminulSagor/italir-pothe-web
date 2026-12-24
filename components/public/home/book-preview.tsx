"use client";

import Image from "next/image";
import { BookOpen, X } from "lucide-react";
import { useRef, useState } from "react";

const PAGE_WIDTH = 1083;
const PAGE_HEIGHT = 1624;

/** Sample pages only: never add the full book to this public folder. */
const chapters = [
  {
    title: "সূচিপত্র",
    description: "বইয়ে কী কী আছে, এক নজরে",
    pages: [5, 6],
  },
  {
    title: "গ্রামার ব্যাখ্যা",
    description: "অধ্যায় ৬: Essere ও Avere",
    pages: [46, 47],
  },
  {
    title: "Stage 2",
    description: "দৈনন্দিন জীবনে ইতালিয়ান",
    pages: [156, 159, 160],
  },
  {
    title: "স্পিকিং",
    description: "পরীক্ষার মতো রোল-প্লে ও মনোলগ",
    pages: [179, 180, 181],
  },
  {
    title: "CILS A2",
    description: "পরীক্ষার প্রস্তুতি ও সিমুলেশন",
    pages: [470, 471, 474, 475],
  },
];

const toBanglaNumber = (value: number) => value.toLocaleString("bn-BD");

export function BookPreview() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = chapters[activeIndex];

  const showChapter = (index: number) => {
    setActiveIndex(index);
    pagesRef.current?.scrollTo({ top: 0 });
  };

  const openChapter = (index: number) => {
    dialogRef.current?.showModal();
    showChapter(index);
  };

  return (
    <section
      className="scroll-mt-20 bg-[#F3F5F1] py-16 text-[#12240A] sm:py-20"
      id="preview"
      lang="bn"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold leading-[1.35] sm:text-[2.75rem] sm:leading-[1.3]">
          বইয়ের ভেতরে দেখুন
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-[#55634D]">
          কেনার আগে কিছু পৃষ্ঠা পড়ে নিন। যেকোনো একটি অংশে ক্লিক করুন।
        </p>

        <ul className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {chapters.map(({ title, description, pages }, index) => (
            <li key={title}>
              <button
                className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-white text-left transition hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#276302] focus-visible:ring-offset-2"
                onClick={() => openChapter(index)}
                type="button"
              >
                <span className="block h-44 w-full overflow-hidden border-b border-[#E4E8E1] px-3 pt-3 sm:h-56">
                  <Image
                    alt=""
                    className="h-auto w-full"
                    height={PAGE_HEIGHT}
                    sizes="(min-width: 1024px) 230px, 45vw"
                    src={`/images/book/page-${pages[0]}.webp`}
                    width={PAGE_WIDTH}
                  />
                </span>
                <span className="flex flex-1 flex-col p-4">
                  <span className="text-lg font-extrabold">{title}</span>
                  <span className="mt-1 flex-1 leading-6 text-[#55634D]">
                    {description}
                  </span>
                  <span className="mt-3 flex items-center gap-2 font-bold text-[#276302] group-hover:underline">
                    <BookOpen aria-hidden="true" size={18} />
                    {toBanglaNumber(pages.length)} পৃষ্ঠা পড়ুন
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        aria-label="বইয়ের নমুনা পৃষ্ঠা"
        className="m-auto h-dvh max-h-none w-full max-w-none overflow-hidden bg-[#F3F5F1] text-[#12240A] backdrop:bg-[#12240A]/80 sm:h-[94dvh] sm:max-w-4xl sm:rounded-3xl"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        ref={dialogRef}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 bg-[#12240A] px-4 py-3 text-white sm:px-6">
            <h3 className="text-lg font-bold">ইতালিয়ান ভাষা সহজ পাঠ</h3>
            <button
              aria-label="বন্ধ করুন"
              className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              <X aria-hidden="true" size={24} />
            </button>
          </div>

          <div className="flex shrink-0 gap-2 overflow-x-auto border-b border-[#E4E8E1] bg-white px-4 py-3 sm:px-6">
            {chapters.map(({ title }, index) => (
              <button
                aria-pressed={index === activeIndex}
                className={`shrink-0 cursor-pointer rounded-full px-4 py-2 font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#276302] focus-visible:ring-offset-2 ${
                  index === activeIndex
                    ? "bg-[#276302] text-white"
                    : "bg-[#F3F5F1] hover:bg-[#E9ECE6]"
                }`}
                key={title}
                onClick={() => showChapter(index)}
                type="button"
              >
                {title}
              </button>
            ))}
          </div>

          <div
            className="flex-1 space-y-4 overflow-y-auto p-2 sm:p-6"
            ref={pagesRef}
            tabIndex={0}
          >
            {active.pages.map((page) => (
              <Image
                alt={`${active.title}, বইয়ের পৃষ্ঠা ${toBanglaNumber(page)}`}
                className="mx-auto h-auto w-full max-w-3xl bg-white shadow-sm"
                height={PAGE_HEIGHT}
                key={page}
                sizes="(min-width: 640px) 768px, 100vw"
                src={`/images/book/page-${page}.webp`}
                width={PAGE_WIDTH}
              />
            ))}
          </div>
        </div>
      </dialog>
    </section>
  );
}
