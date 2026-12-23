import type { LiveCourse } from "@/types/public-site/live-course.type";

/**
 * Link of the Google Sheet with the live batches. The sheet must be shared as
 * "Anyone with the link: Viewer". Without a link the site only invites people
 * to send a message.
 */
const SHEET_LINK = process.env.LIVE_COURSES_SHEET_URL ?? "";

/** A change in the sheet reaches the site after about this many seconds. */
const REFRESH_SECONDS = 300;
const MAX_COURSES = 6;
const MAX_TEXT_LENGTH = 400;
const MAX_INCLUDES = 8;

/** The words to look for in the first row, so columns may change places. */
const COLUMNS = {
  show: "দেখাবে",
  name: "কোর্সের নাম",
  subtitle: "সাবটাইটেল",
  details: "বিস্তারিত",
  includes: "কী কী থাকছে",
  enrolFrom: "ভর্তি শুরু",
  enrolUntil: "ভর্তির শেষ",
  startDate: "ক্লাস শুরু",
  days: "দিন",
  time: "সময়",
  fee: "ফি",
  status: "অবস্থা",
} as const;

const YES = ["হ্যাঁ", "হ্যা", "yes", "y", "true"];

const clean = (text: string) =>
  text.normalize("NFC").replace(/\s+/g, " ").trim();

/** Reads CSV text, with quotes, commas and line breaks inside cells. */
export function parseCsv(csv: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  const endRow = () => {
    row.push(cell);
    rows.push(row);
    row = [];
    cell = "";
  };

  for (let i = 0; i < csv.length; i += 1) {
    const char = csv[i];

    if (quoted) {
      if (char !== '"') cell += char;
      else if (csv[i + 1] === '"') {
        cell += char;
        i += 1;
      } else quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n") endRow();
    else if (char !== "\r") cell += char;
  }

  if (cell || row.length > 0) endRow();

  return rows;
}

export function readLiveCourses(csv: string): LiveCourse[] {
  const [head = [], ...rows] = parseCsv(csv.replace(/^\uFEFF/, ""));
  const titles = head.map(clean);
  const rawCellOf = (row: string[], column: keyof typeof COLUMNS) =>
    row[
      titles.findIndex((title) => title.startsWith(clean(COLUMNS[column])))
    ] ?? "";
  const cellOf = (row: string[], column: keyof typeof COLUMNS) =>
    clean(rawCellOf(row, column)).slice(0, MAX_TEXT_LENGTH);

  return rows
    .filter(
      (row) =>
        cellOf(row, "name") &&
        YES.map(clean).includes(cellOf(row, "show").toLowerCase()),
    )
    .slice(0, MAX_COURSES)
    .map((row) => ({
      name: cellOf(row, "name"),
      subtitle: cellOf(row, "subtitle"),
      details: cellOf(row, "details"),
      // One thing per line, or with a comma and a space between them.
      includes: rawCellOf(row, "includes")
        .split(/\n|;|,\s/)
        .map(clean)
        .filter(Boolean)
        .slice(0, MAX_INCLUDES),
      enrolFrom: cellOf(row, "enrolFrom"),
      enrolUntil: cellOf(row, "enrolUntil"),
      startDate: cellOf(row, "startDate"),
      days: cellOf(row, "days"),
      time: cellOf(row, "time"),
      fee: cellOf(row, "fee"),
      status: cellOf(row, "status"),
    }));
}

/** The batches to show, or none when the sheet is empty or out of reach. */
export async function getLiveCourses(): Promise<LiveCourse[]> {
  const id = SHEET_LINK.match(
    /^https:\/\/docs\.google\.com\/spreadsheets\/d\/([\w-]+)/,
  )?.[1];

  if (!id) return [];

  try {
    const response = await fetch(
      `https://docs.google.com/spreadsheets/d/${id}/export?format=csv`,
      {
        next: { revalidate: REFRESH_SECONDS },
        signal: AbortSignal.timeout(8000),
      },
    );
    const isCsv = response.headers.get("content-type")?.includes("text/csv");

    // A sheet that is not shared answers with a sign-in page.
    if (!response.ok || !isCsv) return [];

    return readLiveCourses(await response.text());
  } catch {
    return [];
  }
}
