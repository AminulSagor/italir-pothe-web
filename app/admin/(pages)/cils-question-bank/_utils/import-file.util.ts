import { decodeCsv, parseCsv, toCsv } from "@/app/admin/(pages)/play-and-learn/_utils/csv.util";

const MAX_MEGABYTES = 5;

/** Written into an exported fix-list. Ignored when that file comes back. */
export const PROBLEMS_COLUMN = "Problems";

export interface CsvRow {
  /** Row number in the spreadsheet. */
  line: number;
  cells: Record<string, string>;
}

export interface CsvFile {
  fileName: string;
  sizeBytes: number;
  rows: CsvRow[];
}

interface CsvRules {
  columns: string[];
  /** Without these the file is a different file. */
  requiredColumns: string[];
  maxRows: number;
}

const toKey = (name: string) => name.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/** Throws when the file itself cannot be used. Mistakes inside the rows are found later. */
export const readCsvFile = async (file: File, { columns, requiredColumns, maxRows }: CsvRules): Promise<CsvFile> => {
  if (!file.name.toLowerCase().endsWith(".csv")) {
    throw new Error("Choose a .csv file. In Excel use Save As and pick CSV UTF-8.");
  }
  if (file.size > MAX_MEGABYTES * 1024 * 1024) throw new Error(`The file can be at most ${MAX_MEGABYTES} MB.`);

  const [header, ...lines] = parseCsv(decodeCsv(await file.arrayBuffer()).replace(/^\uFEFF/, ""));
  const keys = header.map(toKey);
  const known = [...columns, PROBLEMS_COLUMN].map(toKey);
  const missing = requiredColumns.filter((name) => !keys.includes(toKey(name)));
  const unknown = header.filter((name, index) => name.trim() && !known.includes(keys[index]));
  const repeated = header.filter((name, index) => name.trim() && keys.indexOf(keys[index]) !== index);

  if (missing.length) {
    throw new Error(`The first row must have the column names. Missing: ${missing.join(", ")}. Use the sample file.`);
  }
  if (unknown.length) {
    throw new Error(`This column is not in the sample file: ${unknown.map((name) => name.trim()).join(", ")}.`);
  }
  if (repeated.length) throw new Error(`This column is there twice: ${repeated.join(", ")}.`);

  const rows = lines
    .map((cells, index) => ({
      line: index + 2,
      cells: Object.fromEntries(columns.map((name) => [name, (cells[keys.indexOf(toKey(name))] ?? "").trim()])),
    }))
    .filter(({ cells }) => Object.values(cells).some(Boolean));

  if (!rows.length) throw new Error("The file has no questions.");
  if (rows.length > maxRows) {
    throw new Error(`The file has ${rows.length} rows. Use at most ${maxRows} at a time.`);
  }
  return { fileName: file.name, sizeBytes: file.size, rows };
};

export const downloadCsv = (fileName: string, rows: string[][]): void => {
  // The mark at the start makes Excel show Italian letters correctly.
  const url = URL.createObjectURL(new Blob(["\uFEFF", toCsv(rows)], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};

export const formatSize = (bytes: number): string =>
  bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
