import { Check } from "lucide-react";

const features = [
  "৭টি CV ডিজাইন",
  "ড্রাফট সেভ করে পরে শেষ করুন",
  "PDF হিসেবে CV নিন",
];

export function CvBuilderSection() {
  return (
    <section className="bg-white py-16 text-[#12240A] sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <p className="mb-3 text-lg font-bold text-[#276302]">CV Builder</p>
          <h2
            className="text-3xl font-extrabold leading-[1.35] sm:text-[2.75rem] sm:leading-[1.3]"
            lang="bn"
          >
            কাজের জন্য নিজের CV নিজেই বানান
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

/** A drawn example CV, so no real person's details appear on the site. */
function CvIllustration() {
  return (
    <svg
      aria-label="Example of a CV design"
      className="mx-auto w-full max-w-[340px]"
      role="img"
      viewBox="0 0 340 440"
    >
      <rect fill="#DDE1D9" height="410" rx="18" width="300" x="34" y="26" />
      <rect fill="#fff" height="410" rx="18" width="300" x="14" y="8" />
      <path
        d="M14 26a18 18 0 0 1 18-18h264a18 18 0 0 1 18 18v84H14Z"
        fill="#12240A"
      />
      <circle cx="262" cy="59" fill="#fff" r="32" />
      <circle cx="262" cy="50" fill="#12240A" r="11" />
      <path d="M242 78a20 16 0 0 1 40 0Z" fill="#12240A" />
      <g fill="#fff">
        <rect height="14" rx="7" width="130" x="38" y="36" />
        <rect height="8" opacity=".6" rx="4" width="90" x="38" y="62" />
        <rect height="8" opacity=".6" rx="4" width="110" x="38" y="78" />
      </g>
      {[138, 232, 326].map((y) => (
        <g key={y}>
          <circle cx="46" cy={y + 6} fill="#276302" r="8" />
          <rect fill="#276302" height="10" rx="5" width="92" x="64" y={y + 1} />
          <g fill="#D9E2D2">
            <rect height="8" rx="4" width="226" x="64" y={y + 26} />
            <rect height="8" rx="4" width="204" x="64" y={y + 42} />
            <rect height="8" rx="4" width="150" x="64" y={y + 58} />
          </g>
        </g>
      ))}
    </svg>
  );
}
