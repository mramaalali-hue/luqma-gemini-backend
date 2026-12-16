import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();
const port = Number(process.env.PORT || 3000);
const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

async function generateWithRetry(ai, request, maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await ai.models.generateContent(request);
    } catch (error) {
      const message = String(error?.message || "");
      const retryable =
        message.includes("503") ||
        message.includes("UNAVAILABLE") ||
        message.includes("429");

      if (!retryable || attempt === maxAttempts) {
        throw error;
      }

      const delay = 2000 * Math.pow(2, attempt - 1);

      console.log(`Gemini unavailable. Retrying in ${delay / 1000} seconds...`);

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}
app.use(express.json({ limit: "20kb" }));

import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(__dirname));

const allowedOrigin = process.env.FRONTEND_ORIGIN?.trim();
app.use(
  cors({
    origin(origin, callback) {
      // Permit local tools/curl with no Origin header; if configured, restrict browser origins.
      if (!origin || !allowedOrigin || origin === allowedOrigin)
        return callback(null, true);
      return callback(new Error("Origin is not allowed by CORS"));
    },
  }),
);

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "Luqma Recipes API",
    configured: Boolean(apiKey),
  });
});

app.post("/api/recipes", async (req, res) => {
  if (!apiKey) {
    return res
      .status(500)
      .json({ error: "GEMINI_API_KEY غير مضبوط في ملف .env على الخادم." });
  }

  const body = req.body || {};
  const ingredients = Array.isArray(body.ingredients)
    ? body.ingredients
        .map((v) => String(v).trim())
        .filter(Boolean)
        .slice(0, 30)
    : [];

  if (!ingredients.length) {
    return res.status(400).json({ error: "أضيفي مكوناً واحداً على الأقل." });
  }

  const mealMap = {
    all: "كل الوجبات",
    breakfast: "الفطور",
    lunch: "الغداء",
    dinner: "العشاء",
    snack: "وجبة خفيفة",
  };
  const dietMap = {
    all: "بدون تفضيل",
    vegetarian: "نباتي",
    highprotein: "غني بالبروتين",
  };
  const mealType = mealMap[body.mealType] || "كل الوجبات";
  const diet = dietMap[body.diet] || "بدون تفضيل";
  const maxMinutes = Number.isFinite(Number(body.maxMinutes))
    ? Math.max(1, Math.min(240, Number(body.maxMinutes)))
    : 999;

  const requestedCountRaw = Number(body.numberOfRecipes);
  const requestedCount = Number.isFinite(requestedCountRaw)
    ? Math.max(5, Math.min(12, Math.round(requestedCountRaw)))
    : 10;
  const extraLimitRaw = Number(body.maxExtraIngredients);
  const maxExtraIngredients = Number.isFinite(extraLimitRaw)
    ? Math.max(0, Math.min(4, Math.round(extraLimitRaw)))
    : 2;
  const allowAdditionalIngredients = body.allowAdditionalIngredients !== false;
  const pantryStaples = Array.isArray(body.pantryStaples)
    ? body.pantryStaples
        .map((v) => String(v).trim())
        .filter(Boolean)
        .slice(0, 10)
    : ["ملح", "فلفل أسود", "زيت", "ماء", "بهارات أساسية"];

  const prompt = `
أنت مساعد طبخ عملي ومبتكر، وتريد مساعدة المستخدم على الاستفادة مما لديه وتقليل هدر الطعام.
أنشئ ${requestedCount} وصفة منزلية مختلفة قدر الإمكان باللغة العربية اعتماداً على مكوناته.
المكونات التي قال المستخدم إنها متوفرة: ${ingredients.join("، ")}.
أساسيات المطبخ التي يمكن افتراض وجودها فقط: ${pantryStaples.join("، ")}.
نوع الوجبة المطلوب: ${mealType}.
الوقت الأقصى: ${maxMinutes >= 999 ? "أي وقت" : `${maxMinutes} دقيقة`}.
التفضيل الغذائي: ${diet}.

قواعد الاقتراحات والتنوع:
- قدّم ${requestedCount} اقتراحات مختلفة قدر الإمكان، وليس 3 اقتراحات فقط. نوّع بين أطباق رئيسية، وسندويشات، وسلطات، وشوربات، وأطباق مقلاة أو فرن بحسب مناسبة المكونات.
- لا تشترط أن تستخدم الوصفة جميع المكونات التي ذكرها المستخدم؛ استخدم مجموعات مختلفة منها حتى تظهر أفكار أكثر.
- إذا كانت المكونات قليلة أو أساسية، فاقترح وصفات منطقية تستفيد منها ويمكن إكمالها بمكونات إضافية بسيطة، بحد أقصى ${allowAdditionalIngredients ? maxExtraIngredients : 0} مكونات إضافية غير أساسيات المطبخ.
- رتّب الاقتراحات أولاً حسب سهولة إعدادها والاستفادة من مكونات المستخدم، ثم قدّم أفكاراً مختلفة تحتاج إضافات قليلة.
- لا تكرر الوصفة نفسها باسم مختلف. اجعل طرق التحضير والنكهات متنوعة فعلاً.
- لا تخترع مكونات غير مذكورة على أنها متوفرة. في كل عنصر ضمن ingredients، اجعل available=true فقط إذا كان موجوداً في قائمة المستخدم أو ضمن أساسيات المطبخ أعلاه؛ وإلا اجعل available=false.
- إذا كان التفضيل نباتياً فلا تستخدم لحماً أو سمكاً أو دجاجاً.
- تجنب الوصفات التي تتجاوز الوقت المحدد، واذكر وقتاً واقعياً بالدقائق.
- اكتب خطوات واضحة وعملية ومقادير المكونات معقولة.
- أعد JSON فقط حسب المخطط المطلوب، من دون Markdown أو أي نص إضافي.
`;

  try {
    const ai = new GoogleGenAI({ apiKey });
    console.log("Testing Gemini model:", model);
    const response = await generateWithRetry(ai, {
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              name: { type: "STRING" },
              description: { type: "STRING" },
              minutes: { type: "INTEGER" },
              mealType: {
                type: "STRING",
                enum: ["breakfast", "lunch", "dinner", "snack"],
              },
              emoji: { type: "STRING" },
              ingredients: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    name: { type: "STRING" },
                    available: { type: "BOOLEAN" },
                  },
                  required: ["name", "available"],
                },
              },
              steps: { type: "ARRAY", items: { type: "STRING" } },
            },
            required: [
              "name",
              "description",
              "minutes",
              "mealType",
              "emoji",
              "ingredients",
              "steps",
            ],
          },
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("لم يرجع Gemini محتوى.");
    const recipes = JSON.parse(text);
    if (!Array.isArray(recipes)) throw new Error("صيغة الوصفات غير صحيحة.");

    const safeRecipes = recipes.slice(0, requestedCount).map((r, index) => ({
      id: `ai-${index + 1}`,
      name: String(r.name || "وصفة جديدة"),
      description: String(r.description || ""),
      minutes: Math.max(1, Number(r.minutes) || 20),
      mealType: ["breakfast", "lunch", "dinner", "snack"].includes(r.mealType)
        ? r.mealType
        : "lunch",
      emoji: String(r.emoji || "🍲"),
      ingredients: Array.isArray(r.ingredients)
        ? r.ingredients
            .map((x) => ({
              name: String(typeof x === "string" ? x : x?.name || "").trim(),
              available:
                typeof x === "string"
                  ? ingredients.some((i) => i.includes(x) || x.includes(i))
                  : Boolean(x?.available),
            }))
            .filter((x) => x.name)
        : [],
      steps: Array.isArray(r.steps) ? r.steps.map(String).slice(0, 12) : [],
      tag: "اقتراح ذكي",
    }));

    return res.json({ recipes: safeRecipes });
  } catch (error) {
    console.error("Recipe generation failed:", error?.message || error);
    return res.status(502).json({
      error:
        "تعذر توليد الوصفات حالياً. تحققي من المفتاح وحصة الاستخدام ثم حاولي مجدداً.",
    });
  }
});

app.use((error, _req, res, _next) => {
  if (error?.message === "Origin is not allowed by CORS") {
    return res
      .status(403)
      .json({ error: "هذا الموقع غير مسموح له بالاتصال بالخادم." });
  }
  console.error(error);
  return res.status(500).json({ error: "حدث خطأ غير متوقع في الخادم." });
});

app.listen(port, () => {
  console.log(`Luqma API running at http://localhost:${port}`);
  console.log(`Health check: http://localhost:${port}/api/health`);
});
