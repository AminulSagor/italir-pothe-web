import type { BulkImportConfig, CilsSkill } from "@/types/cils-exam/question-bank.type";

export const bulkImportConfigMock: Record<CilsSkill, BulkImportConfig> = {
  listening: {
    title: "Bulk Import Listening Test Items",
    badge: "Audio + Cue Sheet",
    description:
      "Drop the master audio track and structured item cue sheet to begin your bulk import.",
    primaryDrop: {
      title: "Drop Master Audio Track",
      formats: ".MP3, .WAV, .M4A (Max 50 MB)",
      fileName: "cils_a2_parte2_avvisi_master.mp3",
      fileMeta: "14.2 MB · 03:45 duration detected",
    },
    secondaryDrop: {
      title: "Drop Item Text & Cue Sheet",
      formats: ".CSV, .XLSX, .JSON (Max 5 MB)",
      fileName: "cils_a2_listening_part2_cues.csv",
      fileMeta: "6.8 KB · 6 items parsed (5 mapped, 1 needs review)",
    },
    rows: [
      { id: "bl-1", title: "Annuncio alla stazione di Roma Termini", subtitle: "Cambio di binario del treno regionale per Napoli Centrale.", timing: "00:08 - 00:36", keyLabel: "A", detail: "A: Binario 14 · B: Cancellato", status: "mapped" },
      { id: "bl-2", title: "Comunicazione al supermercato", subtitle: "Offerta speciale nel reparto panetteria fino alle 19:00.", timing: "00:42 - 01:13", keyLabel: "B", detail: "A: Surgelati · B: Pane fresco -30%", status: "mapped" },
      { id: "bl-3", title: "Avviso ai visitatori del Museo Civico", subtitle: "Orario di chiusura delle sale espositive al secondo piano.", timing: "01:19 - 01:45", keyLabel: "A", detail: "A: Chiude alle 18:30 · B: Aperto fino 21:00", status: "mapped" },
      { id: "bl-4", title: "Chiamata d'imbarco a Milano Linate", subtitle: "Volo diretto per Palermo con aggiornamento gate e orario.", timing: "01:51 - ??", keyLabel: "Missing", detail: "A: Gate B4 · B: Ritardo 25 min", status: "review" },
      { id: "bl-5", title: "Messaggio della biblioteca comunale", subtitle: "Modalità di restituzione dei libri presi in prestito ad agosto.", timing: "02:31 - 02:56", keyLabel: "A", detail: "A: Box esterno · B: Solo sportello", status: "mapped" },
      { id: "bl-6", title: "Avviso radiofonico del Comune", subtitle: "Lavori stradali in Via Mazzini e deviazione autobus linea 4.", timing: "03:02 - 03:32", keyLabel: "B", detail: "A: Mezzi pesanti · B: Percorso alternativo", status: "mapped" },
    ],
  },
  reading: {
    title: "Bulk Import Reading Passages",
    badge: "Passages + Answer Keys",
    description:
      "Upload passage text and the answer key sheet, review mapped rows, then finalize the import.",
    primaryDrop: {
      title: "Drop Passage Documents",
      formats: ".DOCX, .TXT, .PDF (Max 20 MB)",
      fileName: "cils_a2_reading_passages.docx",
      fileMeta: "1.2 MB · 6 passages detected",
    },
    secondaryDrop: {
      title: "Drop Answer Key Sheet",
      formats: ".CSV, .XLSX (Max 5 MB)",
      fileName: "cils_a2_reading_keys.csv",
      fileMeta: "4.1 KB · 6 rows parsed (5 valid, 1 needs review)",
    },
    rows: [
      { id: "br-1", title: "Il Centro per l'Impiego", subtitle: "Cloze passage · 6 blanks, 3 distractors", timing: "Part 1", keyLabel: "6/6", detail: "pubblico · leggere · gratuito", status: "mapped" },
      { id: "br-2", title: "Avvisi Municipali: ZTL", subtitle: "Text matching · 6 notices", timing: "Part 2", keyLabel: "6/6", detail: "A-H continuation keys", status: "mapped" },
      { id: "br-3", title: "Corsi Estivi di Lingua", subtitle: "Cloze passage · 6 blanks", timing: "Part 1", keyLabel: "6/6", detail: "iscrizione · lezioni · sconto", status: "mapped" },
      { id: "br-4", title: "Storie di Quartiere", subtitle: "Text matching · 6 notices", timing: "Part 2", keyLabel: "Missing", detail: "Key for text 4 not found", status: "review" },
      { id: "br-5", title: "Annunci Immobiliari", subtitle: "Text matching · 6 notices", timing: "Part 2", keyLabel: "6/6", detail: "A-H continuation keys", status: "mapped" },
    ],
  },
  writing: {
    title: "Bulk Import Writing Questions",
    badge: "Part 1 & Part 2",
    description:
      "Upload a CSV file, review valid rows alongside faulty rows, fix errors, or import valid entries.",
    primaryDrop: {
      title: "Drop Prompt Sheet",
      formats: ".CSV, .XLSX (Max 5 MB)",
      fileName: "cils_a2_writing_prompts_batch.csv",
      fileMeta: "4.5 KB · 11 rows parsed (9 valid, 2 faulty)",
    },
    secondaryDrop: {
      title: "Drop Prompt Images",
      formats: ".JPG, .PNG, .ZIP (Max 50 MB)",
      fileName: "cils_writing_images.zip",
      fileMeta: "18.4 MB · 4 images matched",
    },
    rows: [
      { id: "bw-1", title: "La famiglia al ristorante in centro", subtitle: "Part 1 · Image description", timing: "CILS A2", keyLabel: "Image", detail: "Image pending", status: "mapped" },
      { id: "bw-2", title: "Invito alla festa di compleanno", subtitle: "Part 2 · 3 messages", timing: "CILS A2", keyLabel: "3 msg", detail: "Answer keys ready", status: "mapped" },
      { id: "bw-3", title: "Studenti in biblioteca universitaria", subtitle: "Part 1 · Image description", timing: "CILS B1", keyLabel: "Image", detail: "Image pending", status: "mapped" },
      { id: "bw-4", title: "Cambio turno di lavoro", subtitle: "Part 2 · 3 messages", timing: "C3", keyLabel: "Invalid", detail: "Invalid CEFR value", status: "review" },
      { id: "bw-5", title: "Prenotazione corso di cucina", subtitle: "Part 2 · 2 messages", timing: "CILS A2", keyLabel: "Missing", detail: "Missing message 3", status: "review" },
    ],
  },
  speaking: {
    title: "Bulk Import Oral Prompts",
    badge: "Roleplay + Monologue",
    description:
      "Upload the oral prompt sheet and optional examiner notes to create prompts in bulk.",
    primaryDrop: {
      title: "Drop Oral Prompt Sheet",
      formats: ".CSV, .XLSX (Max 5 MB)",
      fileName: "cils_a2_oral_prompts.csv",
      fileMeta: "3.2 KB · 6 prompts parsed (5 valid, 1 needs review)",
    },
    secondaryDrop: {
      title: "Drop Examiner Notes",
      formats: ".PDF, .DOCX (Max 10 MB)",
      fileName: "examiner_notes_a2.pdf",
      fileMeta: "640 KB · linked to 6 prompts",
    },
    rows: [
      { id: "bs-1", title: "Prenotazione Visita Medica", subtitle: "Roleplay · 2 roles", timing: "CILS A2", keyLabel: "4 turns", detail: "Paziente / Segretaria", status: "mapped" },
      { id: "bs-2", title: "La Mia Giornata Tipo", subtitle: "Monologue · 3 points", timing: "CILS A2", keyLabel: "2 min", detail: "Lavoro · tempo libero", status: "mapped" },
      { id: "bs-3", title: "Reclamo in Albergo", subtitle: "Roleplay · 2 roles", timing: "CILS B1", keyLabel: "Missing", detail: "Role B prompt missing", status: "review" },
      { id: "bs-4", title: "Un Viaggio Indimenticabile", subtitle: "Monologue · 3 points", timing: "CILS A2", keyLabel: "2 min", detail: "Racconto al passato", status: "mapped" },
    ],
  },
};
