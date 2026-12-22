import { Check } from "lucide-react";

const features = [
  "Europass ফরম্যাট",
  "ATS-সহ",
  "Professional আর Standard, দুটোই আছে",
];

export function CvBuilderSection() {
  return (
    <section className="bg-white py-16 text-[#12240A] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 rounded-[2rem] bg-[#EDF3FA] p-6 pt-9 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-16">
          <div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <h2 className="text-[2.75rem] font-extrabold leading-none tracking-[-0.03em] text-[#12305A] sm:text-7xl">
                CV Builder
              </h2>
              <span
                className="rounded-full bg-[#276302] px-7 py-2 text-2xl font-bold text-white sm:text-3xl"
                lang="bn"
              >
                ফ্রি
              </span>
            </div>
            <p
              className="mt-6 text-balance text-3xl font-bold leading-[1.35] sm:text-[2.5rem] sm:leading-[1.3]"
              lang="bn"
            >
              নিজের Europass CV নিজেই তৈরি করুন
            </p>
            <ul
              className="mt-8 grid gap-5 text-xl font-semibold sm:text-2xl"
              lang="bn"
            >
              {features.map((feature) => (
                <li className="flex items-center gap-4" key={feature}>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#276302] text-white">
                    <Check aria-hidden="true" size={19} strokeWidth={3} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <CvIllustration />
        </div>
      </div>
    </section>
  );
}

const INK = "#12305A";

const sideBlocks = [
  {
    title: "CONTATTI",
    top: 172,
    lines: ["Bologna, Italia", "rafi@example.com"],
  },
  {
    title: "LINGUE",
    top: 248,
    lines: ["Bengalese", "Italiano A2", "Inglese B1"],
  },
  { title: "PATENTE", top: 340, lines: ["Categoria B"] },
];

const mainBlocks = [
  {
    title: "Profilo",
    top: 116,
    lines: ["Aiuto cuoco preciso, abituato", "al lavoro di squadra."],
  },
  {
    title: "Esperienza",
    top: 194,
    lines: [
      "2023 – oggi",
      "Aiuto cuoco, Bologna",
      "2021 – 2023",
      "Lavapiatti, Bologna",
    ],
  },
  {
    title: "Formazione",
    top: 308,
    lines: ["Corso di italiano A2", "Diploma di scuola superiore"],
  },
  {
    title: "Competenze",
    top: 386,
    lines: ["Igiene alimentare (HACCP)", "Preparazione dei piatti"],
  },
];

/** A drawn example CV with an invented person, so no real details appear. */
function CvIllustration() {
  return (
    <svg
      aria-label="Example of a Europass CV made in the app, with an invented name"
      className="mx-auto w-full max-w-[400px] rounded-xl bg-white shadow-[0_24px_60px_rgba(18,48,90,0.18)]"
      fontFamily="inherit"
      role="img"
      viewBox="0 0 360 460"
    >
      <rect fill="#F4F7FB" height="460" width="132" />
      <circle cx="66" cy="78" fill="#D9E4F1" r="38" />
      <circle cx="66" cy="68" fill={INK} r="13" />
      <path d="M42 101a24 19 0 0 1 48 0Z" fill={INK} />

      {sideBlocks.map(({ title, top, lines }) => (
        <g key={title}>
          <text
            fill={INK}
            fontSize="9.5"
            fontWeight="800"
            letterSpacing="1"
            x="18"
            y={top}
          >
            {title}
          </text>
          {lines.map((line, index) => (
            <text
              fill="#3D4A5C"
              fontSize="10.5"
              key={line}
              x="18"
              y={top + 19 + index * 17}
            >
              {line}
            </text>
          ))}
        </g>
      ))}

      <text fill={INK} fontSize="24" fontWeight="800" x="154" y="58">
        Rafi Ahmed
      </text>
      <text fill="#3D4A5C" fontSize="13" fontWeight="600" x="154" y="79">
        Aiuto cuoco
      </text>

      {mainBlocks.map(({ title, top, lines }) => (
        <g key={title}>
          <text fill={INK} fontSize="13" fontWeight="800" x="154" y={top}>
            {title}
          </text>
          <path d={`M154 ${top + 8}H340`} stroke="#D9E4F1" strokeWidth="1.5" />
          {lines.map((line, index) => (
            <text
              fill="#3D4A5C"
              fontSize="11.5"
              key={line}
              x="154"
              y={top + 26 + index * 17}
            >
              {line}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}
