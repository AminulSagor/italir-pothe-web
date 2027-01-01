"use client";

import { useState } from "react";

import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";
import { PLAY_LEARN_SKILL_META } from "@/constant/play-and-learn.constant";

import { useMilestonePlace } from "../../_hooks/use-milestone-place";
import { readBulkBatch } from "../../_utils/bulk-batch.util";
import LoadState from "../shared/load-state";
import { PillButton } from "../shared/pill-button";
import BulkUploadPreview from "./bulk-upload-preview";
import CsvImportDialog from "./csv-import-dialog";

interface BulkUploadViewProps {
  milestoneId: string;
  skill: PlayLearnSkill;
}

const BulkUploadView = ({ milestoneId, skill }: BulkUploadViewProps) => {
  const place = useMilestonePlace(milestoneId);
  const [batch, setBatch] = useState(() => readBulkBatch(milestoneId, skill));
  const [importOpen, setImportOpen] = useState(false);

  if (!place.data) return <LoadState error={place.error} onRetry={place.reload} />;
  if (batch) return <BulkUploadPreview place={place.data} batch={batch} />;

  // The page was opened or reloaded without a file.
  return (
    <div className="flex flex-col items-center gap-3 py-20 text-center text-sm text-[#41493B]">
      <p>Choose a CSV file to preview its {PLAY_LEARN_SKILL_META[skill].label.toLowerCase()} questions.</p>
      <PillButton size="sm" onClick={() => setImportOpen(true)}>
        Choose CSV File
      </PillButton>
      {importOpen && (
        <CsvImportDialog
          milestoneId={milestoneId}
          skill={skill}
          milestoneTitle={place.data.milestone.title}
          onClose={() => setImportOpen(false)}
          onImport={setBatch}
        />
      )}
    </div>
  );
};

export default BulkUploadView;
