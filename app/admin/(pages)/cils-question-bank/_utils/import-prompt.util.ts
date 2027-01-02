import { toCsv } from "@/app/admin/(pages)/play-and-learn/_utils/csv.util";

import { IMPORT_FORMATS, PART_COLUMN, TITLE_COLUMN, type ImportSkill } from "../_forms/import-columns";
import { createSampleRows, getImportColumns } from "./set-import.util";
import { PART_LABELS } from "./skill-bank.util";

const describePart = (skill: ImportSkill, part: 1 | 2): string =>
  [
    `Part ${part} (${PART_LABELS[skill][part]}):`,
    ...IMPORT_FORMATS[skill][part].columns.map(({ name, help }) => `- ${name}: ${help}.`),
  ].join("\n");

/** Instructions for any AI assistant to write a file that this page can import. */
export const createImportPrompt = (skill: ImportSkill): string =>
  `Write ${skill} questions for the Italian exam CILS A2 as one CSV file.

Write 5 rows for Part 1 and 5 rows for Part 2. Every row is one complete question set. Use simple Italian of level A2 and a different everyday topic in every row.

The first row has exactly these column names, in this order:
${getImportColumns(skill).join(", ")}

Every row:
- ${PART_COLUMN}: 1 or 2.
- ${TITLE_COLUMN}: a short title that helps the admin find the question. Students do not see it.

${describePart(skill, 1)}

${describePart(skill, 2)}

Rules:
- Leave the columns of the other part empty.
- Put "double quotes" around every cell that has a comma, a quotation mark or a line break, and write a quotation mark inside a cell as "".
- Use the sign | only to separate items.
- Answer only with the CSV, without any explanation.

Example:
${toCsv(createSampleRows(skill))}
`;
