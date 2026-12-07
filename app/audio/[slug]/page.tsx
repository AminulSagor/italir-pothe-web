import type { Metadata } from "next";

import { PublicAudioPage } from "@/components/audio-management/public-audio-page";
import { PublicPageShell } from "@/components/public/layout/public-page-shell";

export const metadata: Metadata = {
  title: "Audio Lesson",
  description: "Listen to a public Italir Pothe audio lesson.",
};

export default async function AudioLessonPage({
  params,
}: PageProps<"/audio/[slug]">) {
  const { slug } = await params;

  return (
    <PublicPageShell>
      <PublicAudioPage slug={slug} />
    </PublicPageShell>
  );
}
