import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
}: PageHeroProps) {
  return (
    <section className="border-b border-[#E4E8E1] bg-[#F3F5F1]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-4xl">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#276302]">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.25] tracking-[-0.01em] text-[#12240A] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#55634D] sm:text-xl">
              {description}
            </p>
          )}
          {actions && (
            <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
          )}
        </div>
      </div>
    </section>
  );
}
