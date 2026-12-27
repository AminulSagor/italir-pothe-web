import type {
  HubQuestionRow,
  PlayLearnSkill,
  SkillBankStats,
  SkillQuestionRow,
  SkillSummary,
} from "@/types/play-and-learn/question-bank.type";

export const SKILL_SUMMARIES: SkillSummary[] = [
  { skill: "listening", activeTypes: 7, questions: 18 },
  { skill: "reading", activeTypes: 6, questions: 15 },
  { skill: "writing", activeTypes: 6, questions: 12 },
  { skill: "speaking", activeTypes: 3, questions: 9 },
];

export const HUB_QUESTIONS: HubQuestionRow[] = [
  { id: "h1", prompt: "«Il treno per Firenze parte dal binario quattro»", skill: "listening", format: "Fill-in-the-Blank", typeId: "fill-blanks" },
  { id: "h2", prompt: "Tabellone Partenze: Ritardo Frecciarossa 9514", skill: "reading", format: "Hotspot Scan", typeId: "reading-hotspot" },
  { id: "h3", prompt: "Richiesta biglietto andata e ritorno per Bologna", skill: "writing", format: "Sentence Builder", typeId: "reconstruction" },
  { id: "h4", prompt: "Chiedere informazioni allo sportello biglietteria", skill: "speaking", format: "Guided Roleplay", typeId: "roleplay" },
  { id: "h5", prompt: "Annuncio ritardo Frecciarossa 9514 per Milano", skill: "listening", format: "Multiple Choice", typeId: "multiple-choice" },
  { id: "h6", prompt: "Orario del Regionale Veloce 2048 per Torino", skill: "reading", format: "Reading Runner", typeId: "reading-runner" },
  { id: "h7", prompt: "Scrivi un messaggio a Luca: arrivo alle 14:30", skill: "writing", format: "Quick Reply", typeId: "quick-reply" },
  { id: "h8", prompt: "Ripeti l'annuncio del binario con intonazione naturale", skill: "speaking", format: "Shadowing", typeId: "shadowing" },
  { id: "h9", prompt: "Riconosci l'immagine: Stazione Termini", skill: "listening", format: "Sound-Image", typeId: "sound-image" },
  { id: "h10", prompt: "Abbina le frasi: Biglietteria vs. Binario", skill: "reading", format: "Phrase Matching", typeId: "phrase-matching" },
  { id: "h11", prompt: "Trova l'errore: «un pizza alle otto»", skill: "writing", format: "Error Spotting", typeId: "error-spotting" },
  { id: "h12", prompt: "Rispondi al controllore: «Dove va?»", skill: "speaking", format: "Situational Q&A", typeId: "situational-qa" },
];

export const SKILL_BANK_STATS: Record<PlayLearnSkill, SkillBankStats> = {
  listening: { total: 168, totalCaption: "Across 7 quiz modules", drafts: 26, draftsCaption: "Pending audio review" },
  reading: { total: 164, totalCaption: "Across 7 quiz modules", drafts: 12, draftsCaption: "Pending passage review" },
  writing: { total: 142, totalCaption: "Across 7 task modules", drafts: 9, draftsCaption: "Pending grading rules" },
  speaking: { total: 96, totalCaption: "Across 7 oral modes", drafts: 14, draftsCaption: "Pending model audio" },
};

export const SKILL_BANK_QUESTIONS: Record<PlayLearnSkill, SkillQuestionRow[]> = {
  listening: [
    { id: "l1", title: "Il treno per Firenze parte dal binario quattro", createdAt: "Dec 22, 2026", media: "uploaded", status: "active", typeId: "fill-blanks" },
    { id: "l2", title: "Buongiorno, vorrei un caffè macchiato al banco", createdAt: "Dec 20, 2026", media: "uploaded", status: "active", typeId: "multiple-choice" },
    { id: "l3", title: "Si prega di convalidare il biglietto prima di salire", createdAt: "Dec 19, 2026", media: "missing", status: "draft", typeId: "transcription" },
    { id: "l4", title: "Abbina le frasi: Biglietteria vs. Binario", createdAt: "Dec 17, 2026", media: "uploaded", status: "active", typeId: "matching-pairs" },
    { id: "l5", title: "Riconosci l'immagine: Stazione Termini", createdAt: "Dec 16, 2026", media: "uploaded", status: "active", typeId: "sound-image" },
    { id: "l6", title: "Annuncio ritardo Frecciarossa 9514 per Milano", createdAt: "Dec 12, 2026", media: "uploaded", status: "active", typeId: "speed-control" },
    { id: "l7", title: "Dove va Marco dopo pranzo?", createdAt: "Dec 10, 2026", media: "missing", status: "draft", typeId: "speed-control" },
    { id: "l8", title: "Tre clip: prenotazione, orario e prezzo", createdAt: "Dec 08, 2026", media: "uploaded", status: "active", typeId: "sentence-match" },
    { id: "l9", title: "A che ora parte il treno per Firenze?", createdAt: "Dec 05, 2026", media: "uploaded", status: "active", typeId: "transcription" },
    { id: "l10", title: "Un cappuccino caldo e un cornetto", createdAt: "Dec 02, 2026", media: "uploaded", status: "active", typeId: "multiple-choice" },
  ],
  reading: [
    { id: "r1", title: "Scegli la risposta corretta sull'orario del treno Frecciarossa", createdAt: "Dec 22, 2026", media: "uploaded", status: "active", typeId: "reading-runner" },
    { id: "r2", title: "Abbina gli annunci della stazione ai loro significato", createdAt: "Dec 20, 2026", media: "uploaded", status: "active", typeId: "phrase-matching" },
    { id: "r3", title: "Leggi l'email di conferma dell'hotel e rispondi alle domande", createdAt: "Dec 19, 2026", media: "uploaded", status: "active", typeId: "speed-ticker" },
    { id: "r4", title: "Ricostruisci il dialogo alla biglietteria di Roma Termini", createdAt: "Dec 17, 2026", media: "missing", status: "draft", typeId: "sentence-jumble" },
    { id: "r5", title: "Trova i sinonimi di «partenza», «ritardo» e «binario» in 20s", createdAt: "Dec 15, 2026", media: "uploaded", status: "active", typeId: "timed-synonyms" },
    { id: "r6", title: "Completa il regolamento bagagli inserendo le preposizioni mancanti", createdAt: "Dec 12, 2026", media: "uploaded", status: "active", typeId: "cloze-deletion" },
    { id: "r7", title: "Tocca dove Luca dice quando arriva", createdAt: "Dec 09, 2026", media: "uploaded", status: "active", typeId: "reading-hotspot" },
    { id: "r8", title: "Leggi il cartello e scegli il binario corretto", createdAt: "Dec 06, 2026", media: "uploaded", status: "active", typeId: "reading-runner" },
  ],
  writing: [
    { id: "w1", title: "Rispondi a Luca: pizza alle otto stasera", createdAt: "Dec 21, 2026", media: "none", status: "active", typeId: "quick-reply" },
    { id: "w2", title: "Detta: «Vorrei un biglietto per Napoli»", createdAt: "Dec 19, 2026", media: "uploaded", status: "active", typeId: "dictation" },
    { id: "w3", title: "Trova l'errore: «un pizza alle otto»", createdAt: "Dec 18, 2026", media: "none", status: "active", typeId: "error-spotting" },
    { id: "w4", title: "Ricostruisci: «Avete un tavolo per due?»", createdAt: "Dec 15, 2026", media: "none", status: "draft", typeId: "reconstruction" },
    { id: "w5", title: "Il binario: abbina il significato in 15s", createdAt: "Dec 12, 2026", media: "none", status: "active", typeId: "rapid-recall" },
    { id: "w6", title: "Completa: biglietto di andata e ___", createdAt: "Dec 10, 2026", media: "none", status: "active", typeId: "fill-blank" },
    { id: "w7", title: "Scrivi tre frasi per la biglietteria", createdAt: "Dec 07, 2026", media: "none", status: "draft", typeId: "free-recall" },
  ],
  speaking: [
    { id: "s1", title: "Chiedi il conto al barista a Firenze", createdAt: "Dec 21, 2026", media: "uploaded", status: "active", typeId: "roleplay" },
    { id: "s2", title: "Formula una frase orale con «convalidare», «binario» e «orario»", createdAt: "Dec 19, 2026", media: "none", status: "active", typeId: "sentence-building" },
    { id: "s3", title: "Ripeti l'annuncio del binario sette", createdAt: "Dec 16, 2026", media: "uploaded", status: "active", typeId: "shadowing" },
    { id: "s4", title: "Simula il cambio prenotazione allo sportello Freccialossa", createdAt: "Dec 14, 2026", media: "missing", status: "draft", typeId: "situational-qa" },
    { id: "s5", title: "Racconta il viaggio di Marco in tre scene", createdAt: "Dec 11, 2026", media: "none", status: "active", typeId: "storytelling" },
    { id: "s6", title: "Chiedi se il posto è libero", createdAt: "Dec 08, 2026", media: "none", status: "active", typeId: "low-pressure-roleplay" },
  ],
};
