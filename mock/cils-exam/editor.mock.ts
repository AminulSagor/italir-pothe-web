import type {
  ListeningEditorData,
  ReadingEditorData,
  SpeakingEditorData,
  WritingEditorData,
} from "@/types/cils-exam/editor.type";

export const listeningEditorMock: ListeningEditorData = {
  dialogueAudio: "cils_a2_parte1_dialoghi_master.mp3",
  announcementAudio: "cils_a2_parte2_avvisi_master.mp3",
  dialogues: [
    { id: "d1", label: "Dialogue 1", range: "00:10 - 00:46", question: "Dove decide di fare colazione Laura prima di andare in ufficio?", options: ["A casa con sua sorella", "Al bar vicino alla fermata del tram", "Alla mensa aziendale"], correctIndex: 1 },
    { id: "d2", label: "Dialogue 2", range: "00:52 - 01:28", question: "Che cosa deve comprare Marco in farmacia per sua madre?", options: ["Uno sciroppo per la tosse", "Delle vitamine per l'inverno", "Un termometro digitale"], correctIndex: 0 },
    { id: "d3", label: "Dialogue 3", range: "01:34 - 02:10", question: "A che ora inizia il corso di cucina italiana il giovedì?", options: ["Alle 17:30", "Alle 18:00", "Alle 19:15"], correctIndex: 2 },
    { id: "d4", label: "Dialogue 4", range: "02:16 - 02:52", question: "Perché Paolo non può andare al cinema con Giulia sabato sera?", options: ["Deve accompagnare i nonni in aeroporto", "Ha un turno di lavoro straordinario", "È raffreddato e preferisce restare a casa"], correctIndex: 0 },
    { id: "d5", label: "Dialogue 5", range: "02:58 - 03:34", question: "Quanto costa l'abbonamento mensile per gli studenti universitari?", options: ["22 euro al mese", "27 euro al mese", "35 euro al mese"], correctIndex: 1 },
    { id: "d6", label: "Dialogue 6", range: "03:40 - 04:18", question: "Quale documento deve portare Chiara allo sportello comunale?", options: ["La tessera sanitaria originale", "Il contratto d'affitto firmato", "Due fototessere recenti e la carta d'identità"], correctIndex: 2 },
  ],
  announcements: [
    { id: "a1", label: "Announcement 1", range: "00:08 - 00:36", question: "Annuncio alla stazione di Roma Termini sul cambio di binario del treno regionale per Napoli.", options: ["Il treno parte dal binario 14 invece che dal binario 8.", "Il treno è stato cancellato per sciopero."], correctIndex: 0 },
    { id: "a2", label: "Announcement 2", range: "00:42 - 01:13", question: "Comunicazione al supermercato sull'offerta speciale nel reparto panetteria fino alle 19:00.", options: ["Lo sconto del 30% riguarda solo i prodotti surgelati.", "Il pane fresco e le focacce sono scontati del 30%."], correctIndex: 1 },
    { id: "a3", label: "Announcement 3", range: "01:19 - 01:45", question: "Avviso per i visitatori del Museo Civico riguardante l'orario di chiusura delle sale al secondo piano.", options: ["Le sale chiudono alle 18:30, mezz'ora prima del solito.", "Il museo resta aperto fino alle 21:00 per le visite guidate."], correctIndex: 0 },
    { id: "a4", label: "Announcement 4", range: "01:51 - 02:25", question: "Chiamata d'imbarco all'aeroporto di Milano Linate per il volo diretto a Palermo.", options: ["I passeggeri devono recarsi al gate B4 entro 10 minuti.", "Il volo ha un ritardo di 25 minuti per maltempo."], correctIndex: 1 },
    { id: "a5", label: "Announcement 5", range: "02:31 - 02:56", question: "Messaggio della biblioteca comunale sulla restituzione dei libri presi in prestito ad agosto.", options: ["I libri possono essere restituiti anche al box esterno.", "È obbligatorio consegnare i libri allo sportello centrale."], correctIndex: 0 },
    { id: "a6", label: "Announcement 6", range: "03:02 - 03:32", question: "Avviso radiofonico del Comune sui lavori stradali in Via Mazzini durante il fine settimana.", options: ["La strada sarà chiusa solo ai mezzi pesanti.", "Gli autobus della linea 4 seguiranno un percorso alternativo."], correctIndex: 1 },
  ],
};

export const readingEditorMock: ReadingEditorData = {
  passageTitle: "Il Centro per l'Impiego",
  passage:
    "Il Centro per l'impiego è un ufficio (0) pubblico che aiuta le persone a trovare lavoro. Gli operatori (1) ____ i cittadini a preparare un curriculum. Al Centro puoi anche (2) ____ gli annunci di lavoro della tua città. Il servizio è (3) ____ per tutti i cittadini residenti. Al primo incontro devi portare un documento d'identità e il codice (4) ____. L'ufficio è aperto dal lunedì al venerdì, la (5) ____ dalle 9 alle 13, il martedì e il giovedì è aperto anche il (6) ____.",
  blanks: [
    { id: "b1", sentence: "Gli operatori (1) ____ i cittadini a preparare un curriculum.", answer: "aiutano" },
    { id: "b2", sentence: "Al Centro puoi anche (2) ____ gli annunci di lavoro.", answer: "leggere" },
    { id: "b3", sentence: "Il servizio è (3) ____ per tutti i cittadini residenti.", answer: "gratuito" },
    { id: "b4", sentence: "Devi portare un documento d'identità e il codice (4) ____.", answer: "fiscale" },
    { id: "b5", sentence: "L'ufficio è aperto dal lunedì al venerdì, la (5) ____ dalle 9 alle 13.", answer: "mattina" },
    { id: "b6", sentence: "Il martedì e il giovedì è aperto anche il (6) ____.", answer: "pomeriggio" },
  ],
  distractors: ["scrivono", "aperto", "sera"],
  texts: [
    { id: "t1", prompt: "Cercasi cameriere per ristorante in centro, anche senza esperienza.", key: "A" },
    { id: "t2", prompt: "Corso gratuito di italiano per stranieri presso la biblioteca comunale.", key: "D" },
    { id: "t3", prompt: "Cercasi commessa con esperienza per negozio di abbigliamento in centro.", key: "C" },
    { id: "t4", prompt: "Avviso ai condomini: domani mattina manca l'acqua dalle 9 alle 12.", key: "F" },
    { id: "t5", prompt: "Palestra Olimpia: corsi di yoga e nuoto per principianti ogni sera.", key: "G" },
    { id: "t6", prompt: "Mercato contadino in Piazza Garibaldi: prodotti freschi a chilometro zero.", key: "H" },
  ],
  continuations: [
    { key: "A", text: "Si richiede disponibilità nel fine settimana." },
    { key: "B", text: "Il biglietto si compra solo online." },
    { key: "C", text: "Orario: dal lunedì al venerdì, dalle 8 alle 14." },
    { key: "D", text: "Le lezioni iniziano il primo lunedì del mese." },
    { key: "E", text: "Il parcheggio è riservato ai residenti." },
    { key: "F", text: "Ci scusiamo per il disturbo: sono lavori urgenti." },
    { key: "G", text: "La prima lezione di prova è gratis." },
    { key: "H", text: "Ogni domenica mattina, frutta e verdura di stagione." },
  ],
};

export const writingEditorMock: WritingEditorData = {
  images: [
    { id: "img-1", fileName: "cils_writing_pizzeria.jpg" },
    { id: "img-2", fileName: "cils_writing_classroom.jpg" },
  ],
  taskTitle: "Descrivi l'immagine",
  instructions:
    "Guarda l'immagine. Scrivi che cosa vedi, il luogo, le persone e che cosa fanno. Scrivi da 40 a 60 parole.",
  minWords: 40,
  maxWords: 60,
  answerKey:
    "Nell'immagine vedo un pizzaiolo che lavora in una pizzeria tradizionale. Ha un grembiule bianco e sta mettendo una pizza nel forno a legna. Sul tavolo ci sono ingredienti freschi.",
  rubric:
    "1. Task Completion (4 pts): Identifies the place, people and main action.\n2. Grammatical Accuracy (3 pts): Correct verb conjugation and articles.\n3. Vocabulary (3 pts): Uses topic-appropriate words.",
  messageMinWords: 15,
  messageMaxWords: 30,
  messageRubric:
    "• Communicative Effectiveness (4 pts): Answers all questions in each incoming message with appropriate register.\n• Grammatical & Orthographic Accuracy (3 pts): Correct verb conjugation, prepositions and punctuation.",
  messages: [
    { id: "m1", title: "Friend Dinner Invitation", prompt: "Ciao! Sabato sera organizzo una cena a casa mia. Puoi venire? Cosa preferisci mangiare?", answer: "Ciao! Grazie per l'invito, vengo molto volentieri sabato sera. Preferisco mangiare la pasta al pomodoro e poi un dolce.", points: 3.5 },
    { id: "m2", title: "Cinema Schedule Change", prompt: "Scusa, oggi non posso andare al cinema alle 18. Possiamo vederci domani alla stessa ora?", answer: "Non preoccuparti! Domani alle 18 va benissimo per me. Ci vediamo davanti all'ingresso del cinema alle 17:45.", points: 3.5 },
    { id: "m3", title: "Weekend Train Trip", prompt: "Domenica vado a Firenze in treno con Marco. Vuoi venire con noi? A che ora preferisci partire?", answer: "Che bella idea! Vengo volentieri. Preferisco partire la mattina presto, verso le otto.", points: 3 },
  ],
};

export const speakingEditorMock: SpeakingEditorData = {
  roles: [
    { id: "r1", label: "Role A", scenarioTitle: "Iscrizione al corso di nuoto", level: "CILS A2", roleTitle: "Genitore / Cliente", prompt: "Vuoi iscrivere tuo figlio a un corso di nuoto. Vai in piscina e chiedi informazioni su orari, prezzi e documenti necessari." },
    { id: "r2", label: "Role B", scenarioTitle: "Segreteria della piscina comunale", level: "CILS A2", roleTitle: "Impiegato della segreteria", prompt: "Lavori nella segreteria della piscina. Rispondi al genitore: i corsi sono il martedì e il giovedì alle 17 e servono il certificato medico e una foto." },
  ],
  topics: [
    { id: "tp1", title: "La mia giornata tipo", level: "CILS A2", duration: "2 min", points: ["A che ora ti svegli e cosa fai la mattina", "Il tuo lavoro o la tua scuola", "Cosa fai nel tempo libero la sera"] },
    { id: "tp2", title: "Un viaggio indimenticabile", level: "CILS A2", duration: "2 min", points: ["Dove sei andato e con chi", "Che cosa hai visto e fatto", "Perché è stato speciale per te"] },
  ],
};
