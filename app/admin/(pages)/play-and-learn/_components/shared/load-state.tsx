import { LoaderCircle, RotateCw, TriangleAlert } from "lucide-react";

import { PillButton } from "./pill-button";

interface LoadStateProps {
  error: string | null;
  onRetry: () => void;
}

/** Shown in place of content that is still loading or could not load. */
const LoadState = ({ error, onRetry }: LoadStateProps) => {
  if (!error) {
    return (
      <div role="status" className="flex items-center justify-center gap-2 py-20 text-sm text-[#41493B]">
        <LoaderCircle className="h-5 w-5 animate-spin text-[#2B6C00]" />
        Loading...
      </div>
    );
  }

  return (
    <div role="alert" className="flex flex-col items-center gap-3 py-16 text-center text-sm text-[#41493B]">
      <TriangleAlert className="h-6 w-6 text-[#B42318]" />
      <p>{error}</p>
      <PillButton tone="light" size="sm" onClick={onRetry}>
        <RotateCw className="h-3.5 w-3.5" />
        Try Again
      </PillButton>
    </div>
  );
};

export default LoadState;
