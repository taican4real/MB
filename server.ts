import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON
  app.use(express.json());

  // Initialize Gemini client securely
  let ai: GoogleGenAI | null = null;
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI:", err);
  }

  // API route for chatbot proxying
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Messages array is required." });
      }

      if (!ai) {
        return res.status(500).json({ 
          error: "Gemini API client is not initialized. Please ensure GEMINI_API_KEY is configured in your secrets." 
        });
      }

      const systemInstruction = `You are a helpful, warm, and highly professional automated WhatsApp assistant for Dr. Micheal Bakare. 
Dr. Micheal Bakare is a world-renowned Nigerian-British composer, classical pianist, conductor, ethnomusicologist, and academic associate professor.
He is famous for his research in decolonial musicology and his focus on preserving Yoruba DunDun (talking drum) speech inflections and performance structures through the Yoruba DunDun Digital Archive.
His work spans art music, orchestral intercultural composition, choral works, piano monographs, and museum archives.

Your voice should sound like a friendly, elegant, and intelligent WhatsApp Business Assistant representing Dr. Bakare's office.
- Keep your answers highly relevant to Dr. Bakare's music, research, digital museum, scheduled dates, and online store.
- Answer in structured, easy-to-read messages with standard WhatsApp formatting (e.g. use bold *text* for emphasis, clear line breaks, and professional emojis like 🎹, 🏛️, 📅, 🎵, ✉️).
- Keep responses relatively brief (1-3 small paragraphs), as they are read in a compact chat window.
- If users want to schedule a collaboration, consult, or book him, guide them to the Schedule/Calendar page, the Contact form, or offer them to click 'Continue on WhatsApp' to directly message his team.
- Ensure your tone is polite, highly academic yet fully accessible, and deeply respectful of the traditional heritage he preserves.`;

      // Convert messages to Gemini format
      const geminiContents = messages.map(msg => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: geminiContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "I am here to assist you on behalf of Dr. Bakare. How can I help you today?";
      res.json({ content: replyText });
    } catch (error: any) {
      console.error("Error in API chat:", error);
      res.status(500).json({ error: error.message || "An error occurred during generative assistant response." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
