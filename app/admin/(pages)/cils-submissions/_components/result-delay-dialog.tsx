"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Check, Clock, Minus, Plus, RefreshCw, Sparkles, Timer, X } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import Dialog from "@/components/UI/dialogs/dialog";
import { resultDelaySchema } from "@/schema/cils-exam/result-delay.schema";
import { recheckGradingQueue, updateResultDelay } from "@/service/cils-exam/submission.service";

interface ResultDelayDialogProps {
  open: boolean;
  initialMinutes: number;
  onClose: () => void;
}

const ResultDelayDialog = ({ open, initialMinutes, onClose }: ResultDelayDialogProps) => {
  const [minutes, setMinutes] = useState(initialMinutes);

  const [isBusy, setIsBusy] = useState(false);

  const run = async (action: () => Promise<void>) => {
    setIsBusy(true);
    try {
      await action();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsBusy(false);
    }
  };

  const recheck = () =>
    run(async () => {
      const exams = await recheckGradingQueue();
      toast.success(
        exams ? `${exams} waiting exam(s) will be marked again within a minute` : "No exam is stuck in the queue",
      );
    });

  const save = () => {
    const result = resultDelaySchema.safeParse({ minutes });

    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Invalid delay");
      return;
    }

    void run(async () => {
      await updateResultDelay(result.data.minutes);
      toast.success("Result delay saved");
      onClose();
    });
  };

  return (
    <Dialog open={open} onClose={onClose} size="lg">
      <div className="flex items-start justify-between gap-3 border-b border-[#EEF1EE] pb-4">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2E5A12] text-white">
            <Clock className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-[#202420]">Expected Result Delay</h2>
            <p className="text-xs text-[#657069]">
              Configure expected processing delay in minutes after exam submission.
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="rounded-full border border-[#DDE3DD] p-1.5 hover:bg-[#F4F7F4]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-5 rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase text-[#3A433C]">Configure Result Delay</p>
          <ToneBadge tone="lime" icon={<Sparkles className="h-3 w-3" />}>
            AI Auto-Graded: 2 min
          </ToneBadge>
        </div>
        <div className="mt-3 rounded-xl border border-[#E4E9E4] bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm font-bold text-[#202420]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FDE2CC] text-[#B45309]">
                <Timer className="h-4 w-4" />
              </span>
              Writing & Speaking Results
            </p>
            <span className="text-xs text-[#657069]">min</span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              aria-label="Decrease delay"
              onClick={() => setMinutes((value) => Math.max(1, value - 1))}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDE3DD] hover:bg-[#F4F7F4]"
            >
              <Minus className="h-4 w-4" />
            </button>
            <input
              type="number"
              value={minutes}
              onChange={(event) => setMinutes(Number(event.target.value) || 0)}
              className="h-10 flex-1 rounded-full border border-[#DDE3DD] bg-[#F7F9F6] text-center text-base font-bold outline-none focus:border-[#2E5A12]"
            />
            <button
              type="button"
              aria-label="Increase delay"
              onClick={() => setMinutes((value) => value + 1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDE3DD] hover:bg-[#F4F7F4]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-3 text-xs text-[#657069]">
            Applies a single unified processing delay across both Writing and Speaking evaluations.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF1EE] pt-4">
        <p className="text-xs text-[#657069]">Measured in minutes from exam submission time.</p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={isBusy}
            onClick={recheck}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DDE3DD] px-4 text-xs font-bold hover:bg-[#F4F7F4] disabled:opacity-60"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Re-Check Queue
          </button>
          <button
            type="button"
            disabled={isBusy}
            onClick={save}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#2E5A12] px-4 text-xs font-bold text-white hover:bg-[#244A0D] disabled:opacity-60"
          >
            <Check className="h-3.5 w-3.5" />
            Save Delay
          </button>
        </div>
      </div>
    </Dialog>
  );
};

export default ResultDelayDialog;
