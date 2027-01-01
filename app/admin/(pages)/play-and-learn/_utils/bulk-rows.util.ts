import { checkQuestions } from "@/service/play-and-learn/play-and-learn.service";
import type { BulkRowStatus, BulkUploadRow, ParsedBulkRow } from "@/types/play-and-learn/bulk-upload.type";
import type { PlayLearnSkill, QuestionContent } from "@/types/play-and-learn/question-bank.type";
import type { QuestionForm } from "@/types/play-and-learn/question-editor.type";

import { findQuestionForm, QUESTION_FORMS } from "../_forms";
import { BULK_FORMATS } from "../_forms/bulk-columns";
import { BULK_SAMPLES } from "../_forms/bulk-samples";
import { parseCsv, toCsv } from "./csv.util";
import { describeProblem, toSavedContent } from "./question-payload.util";

export const MAX_BULK_QUESTIONS = 500;

const FORMAT_COLUMN = "Format";
const FEEDBACK_COLUMNS = ["Correct Feedback", "Incorrect Feedback"];
const MAX_ERRORS = 5;

const toKey = (value: string) => value.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const getColumns = (skill: PlayLearnSkill): string[] => [
  FORMAT_COLUMN,
  ...new Set(Object.values(BULK_FORMATS[skill]).flatMap((format) => format.columns.map((column) => column.name))),
  ...FEEDBACK_COLUMNS,
];

export const createSampleCsv = (skill: PlayLearnSkill): string => {
  const columns = getColumns(skill);

  return toCsv([columns, ...BULK_SAMPLES[skill].map((row) => columns.map((column) => row[column] ?? ""))]);
};

const readContent = (form: QuestionForm, skill: PlayLearnSkill, readCell: (column: string) => string) => {
  const format = BULK_FORMATS[skill][form.id];
  const parsed: QuestionContent = {};
  const problems: string[] = [];
  const context = { parsed, report: (problem: string) => void problems.push(problem) };

  format.columns.forEach(({ name, field, read, clearWhenEmpty }) => {
    const cell = readCell(name);
    const value = cell ? read(cell, context) : clearWhenEmpty ? null : undefined;

    if (value !== undefined) parsed[field] = value;
  });

  const content = { ...form.initial, ...(format.build?.(context) ?? parsed) };
  return { content: toSavedContent(form, content), problems };
};

/** Reads a CSV file. Throws when the file itself cannot be used. */
export const parseQuestionCsv = (skill: PlayLearnSkill, text: string): ParsedBulkRow[] => {
  const [header, ...lines] = parseCsv(text.replace(/^\uFEFF/, ""));
  const known = getColumns(skill).map(toKey);
  const keys = header.map(toKey);

  const unknown = header.filter((name, index) => name.trim() && !known.includes(keys[index]));
  const repeated = header.filter((name, index) => name.trim() && keys.indexOf(keys[index]) !== index);

  if (!keys.includes(toKey(FORMAT_COLUMN))) {
    throw new Error("The first row must have the column names, starting with Format. Use the sample file.");
  }
  if (unknown.length) {
    throw new Error(`This column is not in the sample file: ${unknown.map((name) => name.trim()).join(", ")}.`);
  }
  if (repeated.length) throw new Error(`This column is there twice: ${repeated.join(", ")}.`);

  const filled = lines
    .map((cells, index) => ({ cells, line: index + 2 }))
    .filter(({ cells }) => cells.some((cell) => cell.trim()));

  if (!filled.length) throw new Error("The file has no questions.");
  if (filled.length > MAX_BULK_QUESTIONS) {
    throw new Error(`The file has ${filled.length} questions. Upload at most ${MAX_BULK_QUESTIONS} at a time.`);
  }

  const errors: string[] = [];
  const rows = filled.flatMap(({ cells, line }) => {
    const readCell = (column: string) => (cells[keys.indexOf(toKey(column))] ?? "").trim();
    const name = readCell(FORMAT_COLUMN);
    const form = QUESTION_FORMS[skill].find((item) => [item.id, item.label].some((label) => toKey(label) === toKey(name)));

    if (!form) {
      errors.push(name ? `Row ${line}: “${name}” is not a ${skill} format.` : `Row ${line}: Format is empty.`);
      return [];
    }

    const { content, problems } = readContent(form, skill, readCell);

    return {
      id: `row-${line}`,
      line,
      typeId: form.id,
      content,
      correctFeedback: readCell(FEEDBACK_COLUMNS[0]),
      incorrectFeedback: readCell(FEEDBACK_COLUMNS[1]),
      cellProblems: problems,
    };
  });

  if (errors.length) {
    const more = errors.length - MAX_ERRORS;

    throw new Error([...errors.slice(0, MAX_ERRORS), ...(more > 0 ? [`and ${more} more.`] : [])].join("\n"));
  }
  return rows;
};

/** Lets the backend check the rows with the same rules as the question form. */
export const checkBulkRows = async (skill: PlayLearnSkill, rows: ParsedBulkRow[]): Promise<BulkUploadRow[]> => {
  const checks = await checkQuestions(
    skill,
    rows.map(({ typeId, content, correctFeedback, incorrectFeedback }) => ({
      type: typeId,
      content,
      correctFeedback,
      incorrectFeedback,
    })),
  );

  return rows.map((row, index) => {
    const form = findQuestionForm(skill, row.typeId);
    const describe = (problems: string[]) => problems.map((problem) => describeProblem(form, problem));
    const { title, mediaStatus, invalid, missing } = checks[index];

    return { ...row, title, mediaStatus, invalid: describe(invalid), missing: describe(missing) };
  });
};

export const getBulkRowProblems = (row: BulkUploadRow): string[] => [
  ...row.invalid,
  ...row.cellProblems,
  ...row.missing,
];

export const getBulkRowStatus = (row: BulkUploadRow): BulkRowStatus => {
  if (row.invalid.length) return "fix";
  return getBulkRowProblems(row).length ? "draft" : "ready";
};
