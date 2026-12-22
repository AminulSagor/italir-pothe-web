import { Check } from "lucide-react";

const features = [
  "Europass ফরম্যাটে নিজের CV বানাতে পারবেন",
  "ATS-সহ, তাই কোম্পানির কম্পিউটার সহজে পড়তে পারে",
  "৭টি ডিজাইন থেকে পছন্দেরটা বেছে নিতে পারবেন",
  "Professional আর Standard, দুই ধরনের CV বানাতে পারবেন",
  "Professional CV-তে GitHub, ওয়েবসাইটের মতো লিংক যোগ করতে পারবেন",
  "ড্রাফট রেখে পরে শেষ করতে পারবেন, PDF-ও নামাতে পারবেন",
];

export function CvBuilderSection() {
  return (
    <section className="bg-white py-16 text-[#12240A] sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <p className="mb-4 flex items-center gap-3 text-lg font-bold text-[#276302]">
            CV Builder
            <span
              className="rounded-full bg-[#276302] px-4 py-1 text-base font-extrabold text-white"
              lang="bn"
            >
              ফ্রি
            </span>
          </p>
          <h2
            className="text-3xl font-extrabold leading-[1.35] sm:text-[2.75rem] sm:leading-[1.3]"
            lang="bn"
          >
            নিজের Europass CV নিজেই বানান
          </h2>
          <p
            className="mt-4 max-w-xl text-lg leading-8 text-[#55634D]"
            lang="bn"
          >
            অ্যাপে ডিজাইন বেছে নিন, নিজের তথ্য দিন, আর মালিকের কাছে পাঠানোর মতো
            CV তৈরি করুন।
          </p>
          <ul className="mt-7 grid gap-3 text-lg font-semibold" lang="bn">
            {features.map((feature) => (
              <li className="flex items-start gap-3" key={feature}>
                <Check
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[#276302]"
                  size={22}
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <CvIllustration />
      </div>
    </section>
  );
}

const sections = [
  {
    title: "PROFILO",
    top: 146,
    lines: [
      "Aiuto cuoco con 3 anni di esperienza,",
      "preciso e abituato al lavoro di squadra.",
    ],
  },
  {
    title: "ESPERIENZA",
    top: 212,
    lines: [
      "Aiuto cuoco, ristorante a Bologna",
      "2023 – oggi",
      "Lavapiatti, pizzeria a Bologna",
    ],
  },
  {
    title: "FORMAZIONE",
    top: 294,
    lines: ["Corso di italiano, livello A2", "Diploma di scuola superiore"],
  },
  {
    title: "COMPETENZE",
    top: 360,
    lines: [
      "Italiano A2 · Inglese B1 · Bengalese",
      "Igiene alimentare (HACCP)",
    ],
  },
];

/** A drawn example CV with an invented person, so no real details appear. */
function CvIllustration() {
  return (
    <svg
      aria-label="Example of a CV made in the app, with an invented name"
      className="mx-auto w-full max-w-[380px]"
      fontFamily="inherit"
      role="img"
      viewBox="0 0 340 452"
    >
      <rect fill="#DDE1D9" height="420" rx="14" width="300" x="34" y="26" />
      <rect
        fill="#fff"
        height="420"
        rx="14"
        stroke="#DDE1D9"
        width="300"
        x="14"
        y="8"
      />
      <path
        d="M14 22a14 14 0 0 1 14-14h272a14 14 0 0 1 14 14v92H14Z"
        fill="#0B4A86"
      />
      <circle cx="266" cy="61" fill="#fff" r="32" />
      <circle cx="266" cy="52" fill="#0B4A86" r="11" />
      <path d="M246 80a20 16 0 0 1 40 0Z" fill="#0B4A86" />
      <g fill="#fff">
        <text fontSize="21" fontWeight="800" x="34" y="47">
          Rafi Ahmed
        </text>
        <text fontSize="12" fontWeight="600" x="34" y="66">
          Aiuto cuoco
        </text>
        <text fontSize="10" opacity=".85" x="34" y="86">
          Bologna, Italia
        </text>
        <text fontSize="10" opacity=".85" x="34" y="100">
          rafi@example.com
        </text>
      </g>
      {sections.map(({ title, top, lines }) => (
        <g key={title}>
          <text fill="#0B4A86" fontSize="12" fontWeight="800" x="34" y={top}>
            {title}
          </text>
          <path d={`M34 ${top + 7}H294`} stroke="#C9D9E8" />
          {lines.map((line, index) => (
            <text
              fill="#34422C"
              fontSize="11.5"
              key={line}
              x="34"
              y={top + 24 + index * 16}
            >
              {line}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}
