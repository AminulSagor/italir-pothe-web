import { FileSpreadsheet, Tag } from "lucide-react";

import type { BulkUploadRow } from "@/types/play-and-learn/bulk-upload.type";

interface BulkPreviewStripProps {
  row: BulkUploadRow;
  index: number;
  total: number;
  fileName: string;
}

const BulkPreviewStrip = ({ row, index, total, fileName }: BulkPreviewStripProps) => {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-[#B5F27A] bg-[#F4FCEB] px-4 py-3 text-xs">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2E5A12] px-3 py-1 font-bold text-white">
        <Tag className="h-3 w-3" />
        Bulk Upload Preview
      </span>
      <span className="rounded-full border border-[#DDE3DD] bg-white px-3 py-1 font-semibold text-[#202420]">
        Row {index + 1} of {total}
      </span>
      <span className="rounded-full border border-[#DDE3DD] bg-white px-3 py-1 font-semibold text-[#202420]">
        {row.module}
      </span>
      <span className="inline-flex items-center gap-1.5 text-[#657069]">
        <FileSpreadsheet className="h-3.5 w-3.5" />
        Parsed from <span className="font-bold text-[#202420]">{fileName}</span>
      </span>
      <span
        className={`ml-auto rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${
          row.status === "ready" ? "bg-[#B5F27A] text-[#1F3D0C]" : "bg-[#FDE2CC] text-[#B45309]"
        }`}
      >
        {row.status}
      </span>
    </div>
  );
};

export default BulkPreviewStrip;
