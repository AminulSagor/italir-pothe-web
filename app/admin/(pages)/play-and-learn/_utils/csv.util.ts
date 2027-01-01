/** Excel may save Italian letters in the older Windows encoding. */
export const decodeCsv = (buffer: ArrayBuffer): string => {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(buffer);
  } catch {
    return new TextDecoder("windows-1252").decode(buffer);
  }
};

/** Excel uses a semicolon or a tab in some countries. */
const findDelimiter = (text: string): string => {
  const header = text.split(/\r?\n/, 1)[0];
  const count = (delimiter: string) => header.split(delimiter).length;

  return [",", ";", "\t"].reduce((best, delimiter) => (count(delimiter) > count(best) ? delimiter : best));
};

/** Every row of the file, empty ones too, so positions match the spreadsheet. */
export const parseCsv = (text: string): string[][] => {
  const delimiter = findDelimiter(text);
  const rows: string[][] = [[""]];
  let isQuoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const row = rows[rows.length - 1];
    const cell = row[row.length - 1];

    if (isQuoted) {
      if (char !== '"') row[row.length - 1] += char;
      else if (text[index + 1] === '"') {
        row[row.length - 1] += char;
        index += 1;
      } else isQuoted = false;
    } else if (char === '"' && !cell) isQuoted = true;
    else if (char === delimiter) row.push("");
    else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      rows.push([""]);
    } else row[row.length - 1] += char;
  }

  if (isQuoted) throw new Error("The file has a quotation mark that is never closed.");
  return rows;
};

export const toCsv = (rows: string[][]): string =>
  rows
    .map((row) => row.map((cell) => (/[",;\r\n]/.test(cell) ? `"${cell.replace(/"/g, '""')}"` : cell)).join(","))
    .join("\r\n");
