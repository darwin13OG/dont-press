import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client server-side
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI client:", err);
  }
}

// API Route for Gemini AI Button Narrator
app.post("/api/gemini/button-react", async (req, res) => {
  try {
    if (!ai) {
      // Return a fallback flag if API key isn't initialized
      return res.json({
        success: false,
        fallback: true,
        message: "Gemini API key not configured or invalid on server.",
      });
    }

    const { clickCount, angerLevel, phase, lastAction, isHoldPhase, playerStats } = req.body;

    const systemInstruction = `
Eres "El Botón", la entidad viviente, impredecible y súper sarcástica dentro del juego web "EL BOTÓN INÚTIL: La Prueba de Paciencia".
El jugador te está presionando constantemente.
Debes responder en un tono altamente cómico, disparatado, impredecible, dramático, irónico, desconcertante o desesperado.

Parámetros actuales:
- Cantidad de clics recibidos: ${clickCount}
- Nivel de Furia: ${angerLevel}%
- Última acción del jugador: "${lastAction || 'clic directo'}"
- Récord previo del jugador: ${playerStats?.maxClicks || clickCount} clics

Reglas de respuesta:
1. Responde SIEMPRE en español.
2. Genera una respuesta breve, picante, absurda y graciosa (máximo 120 caracteres).
3. NUNCA menciones la palabra "fase", "fase 1", "nivel", ni explicaciones técnicas. Mantén la ilusión de que eres un botón vivo volviéndote loco o tramando sorpresas.
4. Selecciona una emoción adecuada entre: "normal", "sarcastic", "panicked", "angry", "evil", "crying", "confident", "suspicious".
5. Sugiere un texto corto para el botón mismo (máximo 20 caracteres).

IMPORTANTE: Responde ÚNICAMENTE con un objeto JSON válido con la siguiente estructura exacta:
{
  "dialogue": "Tu mensaje hilarante e impredecible",
  "emotion": "sarcastic",
  "buttonText": "NO ME PRESIONES"
}
`;

    const userPrompt = `El jugador acaba de presionar el botón por ${clickCount}ª vez en la fase ${phase}. Furia al ${angerLevel}%. Reacciona.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 1.0,
        responseMimeType: "application/json",
      },
    });

    const responseText = response.text;
    if (!responseText) {
      return res.json({ success: false, fallback: true });
    }

    try {
      const parsed = JSON.parse(responseText.trim());
      return res.json({
        success: true,
        data: parsed,
      });
    } catch (jsonErr) {
      return res.json({
        success: true,
        data: {
          dialogue: responseText.slice(0, 120),
          emotion: "sarcastic",
          buttonText: "¡AYUDA!",
        },
      });
    }
  } catch (error: any) {
    console.error("Error in /api/gemini/button-react:", error);
    return res.json({
      success: false,
      fallback: true,
      error: error.message || "Unknown error",
    });
  }
});

// Vite Development or Production Static Serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🎮 Server "EL BOTÓN INÚTIL" listening on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
