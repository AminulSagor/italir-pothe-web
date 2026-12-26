import type {
  SubmissionDetail,
  SubmissionRow,
  SubmissionStat,
} from "@/types/cils-exam/submission.type";

export const submissionStatsMock: SubmissionStat[] = [
  { id: "total", label: "Total Submissions", value: "142", caption: "Last 30 days" },
  { id: "passed", label: "Passed", value: "104", caption: "73.2% pass rate" },
  { id: "failed", label: "Failed / Pending", value: "38", caption: "11 pending review" },
  { id: "auto", label: "AI Auto-Graded", value: "91.5%", caption: "8.5% admin overridden" },
];

export const submissionRowsMock: SubmissionRow[] = [
  { id: "CILS-A2-409", studentName: "Giulia Bianchi", initials: "GB", attempt: 1, submittedAt: "Dec 25, 2026 · 09:42", score: 33, total: 48, percentLabel: "69%", status: "failed", grading: "auto" },
  { id: "CILS-A2-410", studentName: "Luca Ferretti", initials: "LF", attempt: 1, submittedAt: "Dec 25, 2026 · 08:15", score: 42, total: 48, percentLabel: "88%", status: "passed", grading: "auto" },
  { id: "CILS-A2-404", studentName: "Sofia Conti", initials: "SC", attempt: 2, submittedAt: "Dec 24, 2026 · 18:05", score: 28, total: 48, percentLabel: "Partial", status: "pending", grading: "queued" },
  { id: "CILS-A2-401", studentName: "Matteo Romano", initials: "MR", attempt: 1, submittedAt: "Dec 24, 2026 · 15:30", score: 36, total: 48, percentLabel: "75%", status: "passed", grading: "override" },
  { id: "CILS-A2-398", studentName: "Elena Moretti", initials: "EM", attempt: 1, submittedAt: "Dec 23, 2026 · 19:12", score: 45, total: 48, percentLabel: "94%", status: "passed", grading: "auto" },
  { id: "CILS-A2-395", studentName: "Davide Ricci", initials: "DR", attempt: 2, submittedAt: "Dec 23, 2026 · 11:48", score: 24, total: 48, percentLabel: "50%", status: "failed", grading: "auto" },
  { id: "CILS-A2-392", studentName: "Chiara Galli", initials: "CG", attempt: 1, submittedAt: "Dec 22, 2026 · 16:04", score: 31, total: 48, percentLabel: "Partial", status: "pending", grading: "queued" },
];

export const resultDelayMinutesMock = 20;

export const buildSubmissionDetailMock = (row: SubmissionRow): SubmissionDetail => ({
  row,
  examLabel: `CILS A2 Simulation · Attempt ${row.attempt} · Submitted ${row.submittedAt}`,
  passThreshold: "Pass threshold: 29 / 48 (min 6 per section)",
  failureReason: row.status === "failed" ? "Failed (Listening below 6/12)" : null,
  sections: [
    {
      skill: "listening",
      label: "Listening · Ascolto",
      passed: row.status !== "failed",
      provas: [
        { id: "l1", title: "Prova 1: Dialoghi", aiScore: 4, max: 12, resultLabel: "4/12 Correct", resultTone: "red" },
        { id: "l2", title: "Prova 2: Annunci", aiScore: 6, max: 12, resultLabel: "6/12 Correct", resultTone: "lime" },
      ],
      preview: {
        title: "Preview Student Submissions · Listening (Prova 1 & Prova 2)",
        matchedLabel: "5 / 12 items matched",
        choices: [
          { id: "lp1", question: "Q1. Dove decide di fare colazione Laura?", options: ["A casa con sua sorella", "Al bar vicino alla fermata del tram", "Alla mensa aziendale"], studentIndex: 0, correctIndex: 1 },
          { id: "lp2", question: "Q2. Che cosa deve comprare Marco in farmacia?", options: ["Uno sciroppo per la tosse", "Delle vitamine", "Un termometro"], studentIndex: 0, correctIndex: 0 },
          { id: "lp3", question: "Q3. A che ora inizia il corso di cucina?", options: ["Alle 17:30", "Alle 18:00", "Alle 19:15"], studentIndex: 1, correctIndex: 2 },
        ],
      },
    },
    {
      skill: "reading",
      label: "Reading · Lettura",
      passed: true,
      provas: [
        { id: "r1", title: "Prova 1: Completare", aiScore: 10, max: 12, resultLabel: "10/12 Correct", resultTone: "lime" },
        { id: "r2", title: "Prova 2: Abbinamento", aiScore: 12, max: 12, resultLabel: "12/12 Correct", resultTone: "lime" },
      ],
      preview: {
        title: "Preview Student Submissions · Reading (Prova 1 & Prova 2)",
        matchedLabel: "11 / 12 items matched",
        choices: [
          { id: "rp1", question: "Q1. Che cosa indica il cartello del laboratorio?", options: ["L'accesso è vietato al pubblico", "Il laboratorio è chiuso per ferie", "I visitatori devono firmare all'uscita"], studentIndex: 0, correctIndex: 0 },
          { id: "rp2", question: "Q2. Che cosa devi fare prima di entrare in biblioteca?", options: ["Lasciare la borsa all'ingresso", "Chiedere la tessera al banco", "È necessario silenziare il telefono"], studentIndex: 2, correctIndex: 2 },
          { id: "rp3", question: "Q4. Che cosa significa l'avviso in piscina?", options: ["La vasca è riservata ai corsi", "La cuffia si compra alla cassa", "La piscina chiude alle 18:00", "Senza cuffia non si entra in vasca"], studentIndex: 1, correctIndex: 3 },
        ],
      },
    },
    {
      skill: "writing",
      label: "Writing · Scrittura",
      passed: true,
      provas: [
        { id: "w1", title: "Prova 1: Immagine", aiScore: 9, max: 12, resultLabel: "9/12 Score", resultTone: "lime" },
        { id: "w2", title: "Prova 2: 3 messaggi", aiScore: 11, max: 12, resultLabel: "11/12 Score", resultTone: "lime" },
      ],
      preview: {
        title: "Preview Student Submissions · Writing (Prova 1 & Prova 2)",
        matchedLabel: "52 / 40-60 parole",
        texts: [
          { id: "wp1", title: "Prova 1 · Descrivi l'immagine", prompt: "Guarda l'immagine. Scrivi che cosa vedi, il luogo, le persone e che cosa fanno.", answer: "Nella prima immagine vedo un ragazzo che lavora in una pizzeria tradizionale. Sta mettendo una pizza nel forno a legna con una lunga pala di legno. Indossa un grembiule scuro e una maglietta chiara.", wordLabel: "52 parole", hasImage: true },
          { id: "wp2", title: "Prova 2 · Messaggio 1", prompt: "Ciao! Sabato sera organizzo una cena a casa mia. Puoi venire?", answer: "Ciao Domenico! Grazie per l'invito, vengo volentieri. Porto il dolce, va bene?", wordLabel: "14 parole" },
        ],
      },
    },
    {
      skill: "speaking",
      label: "Oral · Produzione Orale",
      passed: true,
      provas: [
        { id: "o1", title: "Prova 1: Dialogo", aiScore: 6, max: 12, resultLabel: "6/12 Score", resultTone: "lime" },
        { id: "o2", title: "Prova 2: Monologo", aiScore: 8, max: 12, resultLabel: "8/12 Score", resultTone: "lime" },
      ],
      preview: {
        title: "Preview Student Submissions · Oral (Prova 1 & Prova 2)",
        matchedLabel: "2 recordings",
        texts: [
          { id: "op1", title: "Prova 1 · Dialogo (transcript)", prompt: "Iscrizione al corso di nuoto", answer: "Buongiorno, vorrei iscrivere mio figlio al corso di nuoto. Quali sono gli orari e quanto costa?", wordLabel: "01:48" },
          { id: "op2", title: "Prova 2 · Monologo (transcript)", prompt: "La mia giornata tipo", answer: "Di solito mi sveglio alle sette, faccio colazione e poi vado al lavoro in autobus.", wordLabel: "02:05" },
        ],
      },
    },
  ],
});
