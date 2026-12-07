import { AudioManagementForm } from "@/components/audio-management/audio-management-form";

export default async function EditAudioPage({
  params,
}: PageProps<"/admin/audio-management/[slug]/edit">) {
  const { slug } = await params;
  return <AudioManagementForm slug={slug} />;
}
