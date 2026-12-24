"use client";

import {
  Award,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Loader2,
  RotateCw,
  SearchX,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
  UserRound,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import Button from "@/components/UI/buttons/button";
import { verifyPublicCertificate } from "@/service/evaluation-center/evaluation-center.service";
import type { ServiceClientError } from "@/service/base/service_client";

interface PublicCertificateVerifyClientProps {
  identifier: string;
}

interface PublicCertificateFile {
  id: string;
  originalName?: string;
  mimeType?: string;
  sizeBytes?: number;
}

interface NormalizedPublicCertificate {
  id: string;
  certificateNumber: string;
  recipientName: string;
  courseTitle: string;
  courseLevel: string | null;
  verificationUrl: string | null;
  status: string;
  issuedAt: string | null;
  revokedAt: string | null;
  revocationReason: string | null;
  isValid: boolean;
  pdfUrl: string | null;
  pdfFile: PublicCertificateFile | null;
}

type LoadProblem = "not-found" | "unavailable";

/**
 * Only an answer from the server may say that a certificate does not exist.
 * Everything else, such as no connection, says nothing about it.
 */
const getProblem = (error: unknown): LoadProblem => {
  const status = (error as Partial<ServiceClientError> | null)?.response
    ?.status;

  return status === 400 || status === 404 || status === 422
    ? "not-found"
    : "unavailable";
};

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const readString = (source: Record<string, unknown> | null, key: string) => {
  if (!source) return "";

  const value = source[key];

  if (value === null || value === undefined) {
    return "";
  }

  return String(value);
};

const readBoolean = (source: Record<string, unknown> | null, key: string) => {
  if (!source) return false;

  const value = source[key];

  return value === true;
};

const normalizePublicCertificate = (
  response: unknown,
): NormalizedPublicCertificate | null => {
  if (!isRecord(response)) {
    return null;
  }

  const nestedCertificate = isRecord(response.certificate)
    ? response.certificate
    : null;

  const source = nestedCertificate || response;

  const id = readString(source, "id");

  const certificateNumber = readString(source, "certificateNumber");

  if (!id || !certificateNumber) {
    return null;
  }

  const pdfFile = isRecord(source.pdfFile)
    ? {
        id: readString(source.pdfFile, "id"),
        originalName: readString(source.pdfFile, "originalName"),
        mimeType: readString(source.pdfFile, "mimeType"),
        sizeBytes: Number(source.pdfFile.sizeBytes || 0),
      }
    : null;

  return {
    id,
    certificateNumber,
    recipientName:
      readString(source, "recipientName") ||
      readString(source, "studentName") ||
      "—",
    courseTitle:
      readString(source, "courseTitle") ||
      readString(source, "courseName") ||
      "—",
    courseLevel: readString(source, "courseLevel") || null,
    verificationUrl: readString(source, "verificationUrl") || null,
    status: readString(source, "status") || "unknown",
    issuedAt: readString(source, "issuedAt") || null,
    revokedAt: readString(source, "revokedAt") || null,
    revocationReason: readString(source, "revocationReason") || null,
    isValid: readBoolean(response, "isValid") || readBoolean(source, "isValid"),
    pdfUrl:
      readString(source, "pdfUrl") || readString(source, "publicUrl") || null,
    pdfFile,
  };
};

const formatDate = (value?: string | null) => {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
};

const formatLabel = (value?: string | null) => {
  if (!value) return "—";

  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
};

export default function PublicCertificateVerifyClient({
  identifier,
}: PublicCertificateVerifyClientProps) {
  const [rawData, setRawData] = useState<unknown>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [problem, setProblem] = useState<LoadProblem | null>(null);

  const [attempt, setAttempt] = useState(0);

  const certificate = useMemo(() => {
    return normalizePublicCertificate(rawData);
  }, [rawData]);

  useEffect(() => {
    let mounted = true;

    const loadCertificate = async () => {
      try {
        setIsLoading(true);
        setProblem(null);

        const response = await verifyPublicCertificate(
          decodeURIComponent(identifier),
        );

        if (mounted) {
          setRawData(response);
        }
      } catch (error) {
        if (mounted) {
          setRawData(null);
          setProblem(getProblem(error));
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    void loadCertificate();

    return () => {
      mounted = false;
    };
  }, [identifier, attempt]);

  const isValid = certificate?.isValid === true;

  const isRevoked =
    certificate?.status === "revoked" || Boolean(certificate?.revokedAt);

  const seal = isLoading
    ? { icon: ShieldCheck, text: "...", color: "text-[#66735F]" }
    : problem === "unavailable"
      ? { icon: ShieldAlert, text: "TRY AGAIN", color: "text-[#66735F]" }
      : !certificate
        ? { icon: SearchX, text: "NOT FOUND", color: "text-[#66735F]" }
        : isValid
          ? { icon: ShieldCheck, text: "VALID", color: "text-[#276302]" }
          : { icon: ShieldX, text: "INVALID", color: "text-[#B42318]" };
  const SealIcon = seal.icon;

  return (
    <div className="bg-[#F3F5F1] px-4 py-12 text-[#12240A] sm:px-6 sm:py-16">
      <section className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-[#276302]/10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="p-8 sm:p-12">
          {isLoading ? (
            <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
              <Loader2 className="size-10 animate-spin text-[#276302]" />

              <p className="mt-5 text-sm font-semibold text-[#55634D]">
                Verifying certificate...
              </p>
            </div>
          ) : problem === "unavailable" ? (
            <ProblemState
              icon={ShieldAlert}
              title="We could not check it right now"
              message="This does not mean the certificate is invalid. Please check your internet connection and try again in a moment."
              onRetry={() => setAttempt((count) => count + 1)}
            />
          ) : !certificate ? (
            <ProblemState
              icon={SearchX}
              title="Certificate not found"
              message="We could not find a certificate with this ID. Please check the ID on the certificate and try again."
            />
          ) : (
            <>
              <div
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] ${
                  isValid
                    ? "bg-[#E9ECE6] text-[#276302]"
                    : "bg-[#FCEBEC] text-[#B42318]"
                }`}
              >
                {isValid ? (
                  <CheckCircle2 className="size-4" />
                ) : (
                  <XCircle className="size-4" />
                )}

                {isValid
                  ? "Certificate Verified"
                  : isRevoked
                    ? "Certificate Revoked"
                    : "Certificate Invalid"}
              </div>

              <h1 className="mt-8 text-4xl font-black leading-tight text-[#12240A] sm:text-5xl">
                {isValid
                  ? "This certificate is valid"
                  : "This certificate is not valid"}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-[#55634D]">
                This result comes directly from the official Italir Pothe
                certificate records.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <DetailCard
                  icon={Award}
                  label="Certificate Number"
                  value={certificate.certificateNumber}
                />

                <DetailCard
                  icon={UserRound}
                  label="Recipient"
                  value={certificate.recipientName}
                />

                <DetailCard
                  icon={ShieldCheck}
                  label="Course"
                  value={certificate.courseTitle}
                />

                <DetailCard
                  icon={CalendarDays}
                  label="Issued On"
                  value={formatDate(certificate.issuedAt)}
                />

                <DetailCard
                  icon={ShieldCheck}
                  label="Status"
                  value={formatLabel(certificate.status)}
                />

                <DetailCard
                  icon={Award}
                  label="Certificate ID"
                  value={certificate.id}
                />

                {certificate.courseLevel && (
                  <DetailCard
                    icon={Award}
                    label="Course Level"
                    value={certificate.courseLevel}
                  />
                )}

                {certificate.pdfFile && (
                  <DetailCard
                    icon={Award}
                    label="PDF File"
                    value={
                      certificate.pdfFile.originalName || certificate.pdfFile.id
                    }
                  />
                )}
              </div>

              {isRevoked && (
                <div className="mt-6 rounded-3xl border border-[#F4D5D2] bg-[#FFF7F6] p-5">
                  <div className="flex items-start gap-3">
                    <ShieldX className="mt-1 size-5 text-[#B42318]" />

                    <div>
                      <p className="font-bold text-[#B42318]">
                        Certificate revoked
                      </p>

                      <p className="mt-2 text-sm leading-6 text-[#7A2E25]">
                        {certificate.revocationReason ||
                          "This certificate was revoked by Italir Pothe administration."}
                      </p>

                      <p className="mt-2 text-xs text-[#7A2E25]/70">
                        Revoked At: {formatDate(certificate.revokedAt)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {certificate.pdfUrl && (
                  <Button
                    size="lg"
                    onClick={() =>
                      window.open(
                        certificate.pdfUrl || "",
                        "_blank",
                        "noopener,noreferrer",
                      )
                    }
                    className="gap-3"
                  >
                    <ExternalLink className="size-5" />
                    Open Certificate
                  </Button>
                )}

                {certificate.verificationUrl && (
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() =>
                      window.open(
                        certificate.verificationUrl || window.location.href,
                        "_blank",
                        "noopener,noreferrer",
                      )
                    }
                    className="gap-3"
                  >
                    <ExternalLink className="size-5" />
                    Verification Link
                  </Button>
                )}
              </div>
            </>
          )}
        </div>

        <div className="relative hidden items-center justify-center bg-[#E9ECE6] p-10 lg:flex">
          <div className="absolute left-16 top-16 size-28 rounded-full border border-[#276302]/10" />

          <div className="absolute bottom-20 right-16 size-36 rounded-full border border-[#276302]/10" />

          <div className="relative flex size-80 items-center justify-center rounded-full bg-white shadow-xl shadow-[#276302]/10">
            <div className="flex size-56 flex-col items-center justify-center rounded-full border border-dashed border-[#276302]/25 text-center">
              <SealIcon className={`size-16 ${seal.color}`} />

              <p
                className={`mt-6 font-black ${seal.color} ${
                  seal.text.length > 7 ? "text-3xl" : "text-5xl"
                }`}
              >
                {seal.text}
              </p>

              <p className="mt-3 text-xs font-bold uppercase tracking-[0.24em] text-[#66735F]">
                Italir Pothe
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function DetailCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Award;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-3xl bg-[#F3F5F1] p-5">
      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-full bg-[#E9ECE6] text-[#276302]">
          <Icon className="size-4" />
        </div>

        <p className="text-[10px] font-bold uppercase tracking-wide text-[#66735F]">
          {label}
        </p>
      </div>

      <p className="mt-3 break-all text-sm font-bold text-[#12240A]">
        {value || "—"}
      </p>
    </div>
  );
}

function ProblemState({
  icon: Icon,
  title,
  message,
  onRetry,
}: {
  icon: typeof Award;
  title: string;
  message: string;
  onRetry?: () => void;
}) {
  const buttonClass =
    "inline-flex h-14 items-center justify-center gap-2.5 rounded-xl px-7 text-base font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#276302] focus-visible:ring-offset-2";

  return (
    <div className="flex min-h-[360px] flex-col justify-center">
      <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-[#E9ECE6] text-[#276302]">
        <Icon className="size-7" />
      </div>

      <h1 className="mt-7 text-3xl font-extrabold leading-tight sm:text-4xl">
        {title}
      </h1>

      <p className="mt-4 max-w-xl text-lg leading-8 text-[#55634D]">
        {message}
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {onRetry && (
          <button
            className={`${buttonClass} bg-[#276302] text-white hover:bg-[#1C4A04]`}
            onClick={onRetry}
            type="button"
          >
            <RotateCw aria-hidden="true" size={20} />
            Try again
          </button>
        )}

        <Link
          className={`${buttonClass} ${
            onRetry
              ? "border border-[#276302] !text-[#276302] hover:bg-[#F3F5F1]"
              : "bg-[#276302] !text-white hover:bg-[#1C4A04]"
          }`}
          href="/certificates/verify"
        >
          Enter another ID
        </Link>
      </div>
    </div>
  );
}
