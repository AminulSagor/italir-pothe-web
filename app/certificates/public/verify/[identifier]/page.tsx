import { PublicPageShell } from "@/components/public/layout/public-page-shell";

import PublicCertificateVerifyClient from "./_components/public-certificate-verify-client";

interface PublicCertificateVerifyPageProps {
  params: Promise<{
    identifier: string;
  }>;
}

export default async function PublicCertificateVerifyPage({
  params,
}: PublicCertificateVerifyPageProps) {
  const { identifier } = await params;

  return (
    <PublicPageShell>
      <PublicCertificateVerifyClient identifier={identifier} />
    </PublicPageShell>
  );
}
