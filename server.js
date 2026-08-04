import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY fehlt in der .env-Datei.");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/api/feedback", async (request, response) => {
  try {
    const {
      action,
      grade,
      subject,
      topic,
      question,
      userAnswer,
      correctAnswer,
    } = request.body;

    if (!action) {
      return response.status(400).json({
        error: "Es wurde keine Aktion übergeben.",
      });
    }

    if (!question) {
      return response.status(400).json({
        error: "Es wurde keine Aufgabe übergeben.",
      });
    }

    console.log("Empfangene KI-Daten:", {
      action,
      grade,
      subject,
      topic,
      question,
      userAnswer,
      correctAnswer,
    });

    const prompt = `
Du bist Leo, ein freundlicher KI-Lernassistent für die Klassenstufe ${grade || "6 bis 8"}.
Antworte kurz, auf deutsch und altersgerecht, ohne Markdown.

Fach: ${subject || "nicht angegeben"}
Thema: ${topic || "nicht angegeben"}
Aufgabe: ${question}
Antwort des Lernenden: ${userAnswer || "noch keine Antwort"}
Richtige Antwort: ${correctAnswer || "nicht angegeben"}

Aktion: ${action}
- Bei "hint": Gib nur einen hilfreichen Hinweis, gib keine vollstänidge Lösung, schreib in höchstens drei kurzen Sätzen.
- Bei "explain": Erkläre die Aufgabe einfach und schrittweise mit höchstens 120 Wörtern.
- Bei "feedback": Die ausgewählte Antwort ist falsch. Bezieh dich auf den Fehler und erkläre kurz den Fehler in höchstens zwei kurzen Sätzen, gib einen hilfreichen Tipp für den nächsten Schritt, schreibe höchstens .
      `
      
      
      ;


      
    const aiResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    const feedback = aiResponse.text?.trim();

    if (!feedback) {
      throw new Error("Gemini hat keine Textantwort zurückgegeben.");
    }

    response.json({
      feedback,
    });
  } catch (error) {
    console.error("Fehler bei der Gemini-Anfrage:", error);

    response.status(500).json({
      error: "Die KI-Antwort konnte nicht geladen werden.",
    });
  }
});

app.listen(3000, () => {
  console.log("Gemini-Server läuft auf http://localhost:3000");
});
