import type { Metadata } from "next";

import { PublicAudioPage } from "@/components/audio-management/public-audio-page";
import { PublicPageShell } from "@/components/public/layout/public-page-shell";
import { BrandLogo } from "@/components/public/shared/brand-logo";

export const metadata: Metadata = {
  title: "Audio Lesson",
  description: "Listen to a public Italir Pothe audio lesson.",
};

export default async function AudioLessonPage({
  params,
}: PageProps<"/audio/[slug]">) {
  const { slug } = await params;

  return (
    <PublicPageShell
      header={
        <header className="bg-[#F7F9F6] px-4 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl items-center border-b border-[#DCE7E0] py-3 sm:py-4">
            <BrandLogo showTagline={false} />
          </div>
        </header>
      }
      showFooter={false}
    >
      <PublicAudioPage key={slug} slug={slug} />
    </PublicPageShell>
  );
}
