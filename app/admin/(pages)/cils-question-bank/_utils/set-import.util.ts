import { checkQuestionSets } from "@/service/cils-exam/question-set.service";
import type { BulkSet, BulkSetCheck, CilsPart } from "@/types/cils-exam/question-set.type";

import {
  IMPORT_FORMATS,
  PART_COLUMN,
  readContent,
  TITLE_COLUMN,
  type ImportColumn,
  type ImportSkill,
} from "../_forms/import-columns";
import { PROBLEMS_COLUMN, type CsvRow } from "./import-file.util";
import { PART_LABELS } from "./skill-bank.util";
import { describeSetProblem } from "./set-problem.util";

const PARTS: CilsPart[] = [1, 2];

export const MAX_IMPORT_ROWS = 200;

export interface ImportRow extends CsvRow {
  /** Null when the Part cell could not be read. */
  set: BulkSet | null;
  check: BulkSetCheck | null;
  problems: string[];
  /** Columns to show for an inline fix. Empty for a valid row. */
  fixColumns: string[];
}

export const getImportColumns = (skill: ImportSkill): string[] => [
  PART_COLUMN,
  TITLE_COLUMN,
  ...new Set(PARTS.flatMap((part) => IMPORT_FORMATS[skill][part].columns.map(({ name }) => name))),
];

const readPart = (skill: ImportSkill, cell: string): CilsPart | null => {
  const value = cell.toLowerCase().replace(/^part\s*/, "").trim();

  return PARTS.find((part) => value === String(part) || value === PART_LABELS[skill][part].toLowerCase()) ?? null;
};

const readSet = (skill: ImportSkill, cells: Record<string, string>): BulkSet | null => {
  const part = readPart(skill, cells[PART_COLUMN]);

  return part && { part, title: cells[TITLE_COLUMN], content: readContent(IMPORT_FORMATS[skill][part], cells) };
};

/** "images[1].modelAnswer is required." belongs to the column with that path. */
const isAbout = (problem: string, { path }: ImportColumn): boolean => {
  const place = problem.split(" ", 1)[0];

  return place === path || place.startsWith(`${path}[`) || path.startsWith(`${place}[`);
};

const findFixColumns = (skill: ImportSkill, part: CilsPart, problems: string[]): string[] => {
  const { columns, relatedColumns } = IMPORT_FORMATS[skill][part];
  const names = problems.flatMap((problem) => {
    if (problem.startsWith("The question title")) return [TITLE_COLUMN];

    const found = columns.filter((column) => isAbout(problem, column)).map(({ name }) => name);
    return found.length ? found : relatedColumns;
  });

  return [...new Set(names)];
};

/** The backend checks the rows with the same rules as the question forms. */
export const checkImportRows = async (skill: ImportSkill, rows: CsvRow[]): Promise<ImportRow[]> => {
  const read = rows.map(({ line, cells }) => ({ line, cells, set: readSet(skill, cells) }));
  const sets = read.flatMap(({ set }) => set ?? []);
  const checks = sets.length ? await checkQuestionSets(skill, sets) : [];
  let position = 0;

  return read.map((row) => {
    if (!row.set) {
      return { ...row, check: null, problems: ["Part must be 1 or 2."], fixColumns: [PART_COLUMN] };
    }

    const check = checks[position++];
    return {
      ...row,
      check,
      problems: check.problems.map(describeSetProblem),
      fixColumns: findFixColumns(skill, row.set.part, check.problems),
    };
  });
};

export const createSampleRows = (skill: ImportSkill): string[][] => {
  const columns = getImportColumns(skill);

  return [
    columns,
    ...PARTS.map((part) => {
      const format = IMPORT_FORMATS[skill][part];

      return columns.map((name) => {
        if (name === PART_COLUMN) return String(part);
        if (name === TITLE_COLUMN) return format.sampleTitle;
        return format.columns.find((column) => column.name === name)?.sample ?? "";
      });
    }),
  ];
};

/** The faulty rows with their problems, ready to correct and upload again. */
export const createFixList = (skill: ImportSkill, rows: ImportRow[]): string[][] => {
  const columns = getImportColumns(skill);

  return [
    [...columns, PROBLEMS_COLUMN],
    ...rows.map(({ cells, problems }) => [...columns.map((name) => cells[name]), problems.join(" ")]),
  ];
};
