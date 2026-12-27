import type { BulkUploadBatch } from "@/types/play-and-learn/bulk-upload.type";
import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";

export const BULK_UPLOAD_BATCHES: Record<PlayLearnSkill, BulkUploadBatch> = {
  listening: {
    fileName: "train_tickets_batch_04.csv",
    rows: [
      { id: "b1", title: "Il treno regionale per Bologna parte dal binario nove", typeId: "fill-blanks", module: "Fill-in-the-Blank", status: "ready", audioFile: "binario_nove.mp3" },
      { id: "b2", title: "Vorrei due biglietti di andata e ritorno per Venezia", typeId: "transcription", module: "Transcription", status: "draft" },
      { id: "b3", title: "Il Frecciarossa 9514 viaggia con quindici minuti di ritardo", typeId: "speed-control", module: "Speed Control", status: "draft" },
      { id: "b4", title: "Abbina la richiesta: «Dove si trova la biglietteria automatica?»", typeId: "matching-pairs", module: "Matching Pairs", status: "draft" },
      { id: "b5", title: "Identifica l'immagine: Obliteratrice verde in stazione", typeId: "sound-image", module: "Sound-Image", status: "draft", needsImage: true },
      { id: "b6", title: "Quale treno offre la coincidenza diretta per Torino Porta Nuova?", typeId: "multiple-choice", module: "Multiple Choice", status: "draft" },
      { id: "b7", title: "«Preferisce un posto vicino al finestrino nella carrozza quattro?»", typeId: "sentence-match", module: "Sentence Match", status: "draft" },
    ],
  },
  reading: {
    fileName: "reading_tickets_batch_04.csv",
    rows: [
      { id: "b1", title: "Abbina le espressioni italiane alla traduzione corretta sul treno", typeId: "phrase-matching", module: "Phrase Matching", status: "ready" },
      { id: "b2", title: "Trova il sinonimo di «obliterare» nel contesto della stazione", typeId: "timed-synonyms", module: "Timed Synonyms", status: "ready" },
      { id: "b3", title: "Riordina i segmenti per formare l'annuncio del capotreno", typeId: "sentence-jumble", module: "Sentence Jumble", status: "ready" },
      { id: "b4", title: "Leggi l'avviso scorrevole sul cambio di binario a Firenze SMN", typeId: "speed-ticker", module: "Speed Ticker", status: "ready" },
      { id: "b5", title: "Orario e fermate del Regionale Veloce 2048 per Torino", typeId: "reading-runner", module: "Reading Comprehension", status: "ready" },
      { id: "b6", title: "Individua il numero del binario e l'orario sul biglietto digitale", typeId: "reading-hotspot", module: "Hotspot", status: "ready" },
      { id: "b7", title: "Completa il regolamento di bordo: «I passeggeri devono ____ il titolo»", typeId: "cloze-deletion", module: "Cloze Deletion", status: "ready" },
    ],
  },
  writing: {
    fileName: "writing_tickets_batch_04.csv",
    rows: [
      { id: "b1", title: "Rispondi al messaggio di Marta sull'orario di arrivo", typeId: "quick-reply", module: "Quick Reply", status: "ready" },
      { id: "b2", title: "Scrivi sotto dettatura l'annuncio del binario", typeId: "dictation", module: "Dictation", status: "ready" },
      { id: "b3", title: "Trova l'errore di accordo nel biglietto", typeId: "error-spotting", module: "Error Spotting", status: "ready" },
      { id: "b4", title: "Ricostruisci la richiesta al capotreno", typeId: "reconstruction", module: "Reconstruction", status: "ready" },
      { id: "b5", title: "Significato rapido: «la coincidenza»", typeId: "rapid-recall", module: "Rapid Recall", status: "ready" },
      { id: "b6", title: "Completa: «Il treno è in ____»", typeId: "fill-blank", module: "Fill-in-the-Blank", status: "ready" },
      { id: "b7", title: "Descrivi la tua stazione preferita", typeId: "free-recall", module: "Free Recall", status: "ready" },
    ],
  },
  speaking: {
    fileName: "oral_tickets_batch_04.csv",
    rows: [
      { id: "b1", title: "Ripeti l'annuncio del binario con intonazione naturale", typeId: "shadowing", module: "Shadowing", status: "ready" },
      { id: "b2", title: "Chiedi un biglietto di andata e ritorno per Roma in 20 secondi", typeId: "fluency-run", module: "Fluency Run-through", status: "ready" },
      { id: "b3", title: "Rispondi al controllore: «Dove va?» e mostra il biglietto", typeId: "situational-qa", module: "Situational Q&A", status: "ready" },
      { id: "b4", title: "Pronuncia una frase completa con «treno», «partire» e «binario»", typeId: "sentence-building", module: "Sentence Building", status: "ready" },
      { id: "b5", title: "Simula il dialogo allo sportello per cambiare un biglietto", typeId: "roleplay", module: "Roleplay", status: "ready" },
      { id: "b6", title: "Racconta cosa succede alla stazione osservando la fotografia", typeId: "storytelling", module: "Storytelling", status: "ready" },
      { id: "b7", title: "Chiedi informazioni al capotreno sul ritardo previsto", typeId: "low-pressure-roleplay", module: "Low-Pressure Roleplay", status: "ready" },
    ],
  },
};
