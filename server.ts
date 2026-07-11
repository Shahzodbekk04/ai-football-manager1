import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// List of fallback offline scenarios in fluent football Uzbek for smooth playing if Gemini is offline
import { OFFLINE_SCENARIOS } from "./src/data";

// Lazy Gemini AI Init
let aiClient: GoogleGenAI | null = null;

function getAI() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Generate Turn API Route
app.post("/api/game/next-turn", async (req, res) => {
  try {
    const { clubName, managerName, turnIndex, metrics, history } = req.body;

    // Filter out previous crises in the session history to prevent repetition
    const previousTitles = (history || []).map((h: any) => h.crisisTitle);
    const availableScenarios = OFFLINE_SCENARIOS.filter(s => !previousTitles.includes(s.crisisTitle));
    const chosenScenario = availableScenarios.length > 0 
      ? availableScenarios[Math.floor(Math.random() * availableScenarios.length)]
      : OFFLINE_SCENARIOS[Math.floor(Math.random() * OFFLINE_SCENARIOS.length)];

    const ai = getAI();
    if (!ai) {
      console.log("No GEMINI_API_KEY found or configuration missing. Loading dynamic offline fallback...");
      return res.json({
        ...chosenScenario,
        _offline: true
      });
    }

    // Format history of decisions for context
    const historyText = history && history.length > 0 
      ? history.map((h: any) => `Turn ${h.turnIndex}: Crisis: "${h.crisisTitle}" -> Choice: "${h.selectedOptionText}"`).join("\n")
      : "Siz endigina ish boshladingiz.";

    const prompt = `
O'zbek tilidagi "AI Football Manager" premium matnli futbol simulyatori uchun navbatdagi dramatik haftalik inqirozni (Weekly Crisis) yarating.

FOYDALANUVCHI MA'LUMOTLARI:
- Klub nomi: "${clubName}"
- Bosh murabbiy (User): "${managerName}"
- Hozirgi ko'rsatkichlar:
  * Budjet: ${metrics.budjet}%
  * Ichki Muhit: ${metrics.ichkiMuhit}%
  * Natija: ${metrics.natija}%
  * Muxlislar: ${metrics.muxlislar}%
  * Rahbariyat Ishonchi: ${metrics.rahbariyat}%
- Hozirgi turn (hafta) raqami: ${turnIndex}
- Oldingi qarorlar tarixi:
${historyText}

YANGI INQIROZ TALABLARI:
1. Ssenariy mutlaqo yangi, yuqori dramatik va real hayotdagi O'zbek futboli muhitiga mos bo'lishi kerak.
2. Mavzular (tanlang yoki yangi yarating):
   - Kiyinish xonasidagi mushtlashuv yoki jiddiy kelishmovchilik.
   - Boshqa boyroq jamoaning asosiy yulduzingizga qiziqishi va uning ketish talabi.
   - Muxlislarning mag'lubiyatlardan so'ng bazaga bostirib kelishi yoki norozilik namoyishi.
   - Hakamlar xatosi tufayli yuzaga kelgan mojaro va OAVdagi tortishuvlar.
   - Rahbariyat a'zosining tarkibga yoki taktikaga aralashishi.
   - Sponsorlik yoki moliyaviy muammo, stadion sharoiti.
   - Futbolchining shaxsiy hayoti va tungi klublar / ruxsatsiz tadbirlar.
3. Hammasi O'zbek tilida, zamonaviy futbol terminologiyasida yozilishi shart (e.g., "transfer oynasi", "dubl", "kiyinish xonasi", "PFL", "ul'tras", "shartnoma", "taktik sxema").
4. Variantlar 3 ta yoki 4 ta bo'lib, har bir variantning ta'siri (impact) jozibador, baland-past darajali va muvozanatlashgan bo'lsin.
5. Ta'sirlar (impact) quyidagi diapazonda bo'lishi lozim (musbat yoki manfiy o'zgarishlar, odatda -25 dan +25 gacha):
   - budjet, ichkiMuhit, natija, muxlislar, rahbariyat.
6. Muxlislar fikri (fanReactions) O'zbekcha internet tarmog'i slanglarida, Telegram kanallari uslubida yozilsin (e.g. "Chor lối bor", "Paxtakor_fan", "Voha_boy", "Taktik_Muxlis").

JAVOB FORMATI:
Siz faqatgina belgilangan JSON sxemasiga mos javob qaytarishingiz lozim. Hech qanday qo'shimcha matn yozmang.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            crisisTitle: { 
              type: Type.STRING,
              description: "The title of the crisis in Uzbek, e.g., 'Kiyinish xonasidagi portlash!'"
            },
            crisisDescription: { 
              type: Type.STRING,
              description: "Detailed, dramatic narrative of the crisis in Uzbek."
            },
            journalistQuestion: { 
              type: Type.STRING,
              description: "A direct, confrontational question from a journalist or board ultimatum."
            },
            options: {
              type: Type.ARRAY,
              description: "3 or 4 premium choices for the manager.",
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING, description: "Option letter: 'A', 'B', 'C', 'D'" },
                  text: { type: Type.STRING, description: "The action text, e.g. 'Uni tarkibdan chetlatish.'" },
                  impactDescription: { type: Type.STRING, description: "Immediate feedback or warning about the option." },
                  impact: {
                    type: Type.OBJECT,
                    properties: {
                      budjet: { type: Type.INTEGER, description: "Integer between -30 and +30" },
                      ichkiMuhit: { type: Type.INTEGER, description: "Integer between -30 and +30" },
                      natija: { type: Type.INTEGER, description: "Integer between -30 and +30" },
                      muxlislar: { type: Type.INTEGER, description: "Integer between -30 and +30" },
                      rahbariyat: { type: Type.INTEGER, description: "Integer between -30 and +30" },
                    },
                    required: ["budjet", "ichkiMuhit", "natija", "muxlislar", "rahbariyat"]
                  }
                },
                required: ["id", "text", "impactDescription", "impact"]
              }
            },
            fanReactions: {
              type: Type.ARRAY,
              description: "2 social media reactions from fans in Uzbek slang.",
              items: {
                type: Type.OBJECT,
                properties: {
                  username: { type: Type.STRING, description: "Telegram style handle e.g. @Real_Muxlis_88" },
                  avatarColor: { type: Type.STRING, description: "Hex color code e.g. #3b82f6" },
                  comment: { type: Type.STRING, description: "Slang Uzbek comment about the situation." }
                },
                required: ["username", "avatarColor", "comment"]
              }
            },
            pressHeadline: { 
              type: Type.STRING,
              description: "A sensational headline in Championat.asia style."
            },
            matchPreview: {
              type: Type.OBJECT,
              description: "Information about the next match.",
              properties: {
                opponent: { type: Type.STRING, description: "Opponent team name e.g. Sogdiyona, Pakhtakor" },
                difficulty: { type: Type.STRING, description: "Difficulty level: 'Oson', 'O'rtacha', 'Qiyin'" }
              },
              required: ["opponent", "difficulty"]
            }
          },
          required: ["crisisTitle", "crisisDescription", "journalistQuestion", "options", "fanReactions", "pressHeadline"]
        }
      }
    });

    const responseText = response.text ? response.text.trim() : "{}";
    const data = JSON.parse(responseText);
    res.json(data);
  } catch (error: any) {
    console.error("Gemini API generation error:", error);
    // Fallback to offline on exception with non-repetitive filtering
    const { history } = req.body;
    const previousTitles = (history || []).map((h: any) => h.crisisTitle);
    const availableScenarios = OFFLINE_SCENARIOS.filter(s => !previousTitles.includes(s.crisisTitle));
    const fallbackScenario = availableScenarios.length > 0 
      ? availableScenarios[Math.floor(Math.random() * availableScenarios.length)]
      : OFFLINE_SCENARIOS[Math.floor(Math.random() * OFFLINE_SCENARIOS.length)];
    res.json({
      ...fallbackScenario,
      _error: error.message
    });
  }
});

// Vite / static file handlers & app.listen wrapped in startServer to support CommonJS without top-level await
async function startServer() {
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
