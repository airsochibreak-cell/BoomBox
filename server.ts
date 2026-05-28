import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with custom User-Agent as requested in guidelines
const api_key = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (api_key) {
  aiClient = new GoogleGenAI({
    apiKey: api_key,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// AI coach assistant endpoint
app.post("/api/coach", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Messages array is required" });
      return;
    }

    if (!aiClient) {
      // Return beautiful intelligent fallback tips in case key is missing so user experience is smooth
      const lastMsg = messages[messages.length - 1]?.text?.toLowerCase() || "";
      let mockReply = "Йоу! Рад тебя слышать в нашей школе Бумбокс! Твой цифровой наставник на связи. Извини, API-ключ Gemini не настроен в секретах, но я все равно дам тебе мощные советы:\n\n";
      
      if (lastMsg.includes("гелик") || lastMsg.includes("windmill")) {
        mockReply += "💪 **По поводу Гелика (Windmill):**\n1. Больше маши мах ногами! Ноги — это твой пропеллер. Если ты согнешь колени, вращение сразу заглохнет.\n2. Тренируйся катиться через лопатки, а не шлепаться тазом на пол.\n3. Сделай акцент на сильный упор беби-фриза перед запуском маха!";
      } else if (lastMsg.includes("флай") || lastMsg.includes("flare")) {
        mockReply += "⭐ **По поводу Флая (Flare):**\n1. Выталкивай таз максимально высоко, грудь должна стремиться вверх в передней фазе.\n2. Резко убирай и меняй опорную руку, не зависай всем весом.\n3. Растяжка решает! Чем шире твой шпагат, тем легче переносить ноги над полом.";
      } else if (lastMsg.includes("хедспин") || lastMsg.includes("headspin")) {
        mockReply += "🎯 **По поводу Хедспина (Headspin):**\n1. Начни с идеальной статичной стойки на голове (треугольник: голова и ладони).\n2. Напряги мышцы шеи и кора.\n3. Всегда надевай Spin-Cap шапку, береги макушку и шею!";
      } else {
        mockReply += "🔥 **Общие советы по Power Move:**\n1. Тщательно разминай запястья, шею и спину перед каждой тренировкой — это база безопасности.\n2. Делай подводящие фризы (беби-фриз, фриз на локте, стойка на руках).\n3. Записывай свои попытки на видео, чтобы видеть ошибки со стороны!";
      }
      
      res.json({ text: mockReply });
      return;
    }

    // Prepare content structure
    // We map client messages to generateContent model
    const systemInstruction = 
      "Ты — легендарный тренер студии брейк-данса 'Бумбокс' (Boombox) по направлению Power Move (силовые элементы брейкинга: гелик/windmill, флай/flare, свайп/swipe, хедспин/headspin, бочка/airflare). " +
      "Твоя цель — отвечать ученикам профессионально, вдохновляюще и крайне доходчиво. " +
      "Давай экспертные пошаговые инструкции по движениям, указывай на частые ошибки, детально расписывай советы по безопасности, разминке и подводящим тренировочным упражнениям. " +
      "Отвечай КРАТКО, СТРУКТУРИРОВАННО на русском языке. Сдабривай речь бодрым b-boy/b-girl рэпперским/хип-хоп сленгом ('Йоу, b-boy!', 'Мир!', 'Качай бит!', 'Увидимся на кругах!'), но сохраняй высокую тренерскую грамотность.";

    // Take the last few messages for chat context
    const contextMessages = messages.slice(-6).map((m: any) => {
      return {
        role: m.sender === "user" ? "user" : "model",
        parts: [{ text: m.text }]
      };
    });

    // Call @google/genai SDK
    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contextMessages,
      config: {
        systemInstruction,
        temperature: 0.85,
      }
    });

    const replyText = response.text || "Йоу! Что-то сбило мой ритм. Спроси меня еще раз о силовых связках!";
    res.json({ text: replyText });

  } catch (error: any) {
    console.error("Coach API Error:", error);
    res.status(500).json({ error: "Ошибка сервера в обработке запроса к тренеру", details: error.message });
  }
});

// Setup Vite Dev server middleware or serve built assets
async function startServer() {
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
    console.log(`Boombox server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
