import { FileSpreadsheet, Tag } from "lucide-react";

interface BulkPreviewStripProps {
  line: number;
  total: number;
  fileName: string;
}

/** Shown above the form while a row of a CSV file is edited. */
const BulkPreviewStrip = ({ line, total, fileName }: BulkPreviewStripProps) => {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-[#7C9A68] bg-[#EAFCE0] px-4 py-3 text-xs">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E4F00] px-3 py-1 font-bold text-white">
        <Tag className="h-3 w-3" />
        Bulk Upload Preview
      </span>
      <span className="rounded-full border border-[#D7DCD0] bg-white px-3 py-1 font-semibold text-[#1A1C1C]">
        Row {line} · {total} in file
      </span>
      <span className="inline-flex items-center gap-1.5 text-[#41493B]">
        <FileSpreadsheet className="h-3.5 w-3.5" />
        Parsed from <span className="font-bold text-[#1A1C1C]">{fileName}</span>
      </span>
    </div>
  );
};

export default BulkPreviewStrip;
