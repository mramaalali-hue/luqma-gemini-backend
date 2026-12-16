import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
import path from "node:path";
import { fileURLToPath } from "node:url";

// ==========================================
// Configuration
// ==========================================

const app = express();

const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ==========================================
// Middleware
// ==========================================

app.disable("x-powered-by");

app.use(express.json({ limit: "20kb" }));

const allowedOrigins = (process.env.FRONTEND_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests without Origin (health checks and server tools).
      if (!origin) return callback(null, true);

      // If no origins are configured, allow all origins.
      if (allowedOrigins.length === 0) {
        return callback(null, true);
      }

      const normalizedOrigin = origin.replace(/\/$/, "");

      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin is not allowed by CORS"));
    },
  }),
);

// Serve static files if present.
app.use(express.static(__dirname));

// ==========================================
// Gemini Retry Handler
// ==========================================

async function generateWithRetry(ai, request, maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await ai.models.generateContent(request);
    } catch (error) {
      const message = String(error?.message || "");

      const retryable =
        message.includes("503") ||
        message.includes("UNAVAILABLE") ||
        message.includes("429") ||
        message.includes("RESOURCE_EXHAUSTED");

      if (!retryable || attempt === maxAttempts) {
        throw error;
      }

      const delay = 2000 * Math.pow(2, attempt - 1);

      console.log(
        `Gemini request failed. Retry ${attempt}/${maxAttempts} in ${delay}ms`,
      );

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw new Error("Gemini request failed after retries.");
}

// ==========================================
// Health Check
// ==========================================

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    ok: true,
    service: "Luqma Recipes API",
    configured: Boolean(API_KEY),
    model: MODEL,
    timestamp: new Date().toISOString(),
  });
});

// ==========================================
// Recipes API
// ==========================================

app.post("/api/recipes", async (req, res) => {
  if (!API_KEY) {
    return res.status(500).json({
      error: "GEMINI_API_KEY غير مضبوط في إعدادات الخادم.",
    });
  }

  const body = req.body || {};

  const ingredients = Array.isArray(body.ingredients)
    ? body.ingredients
        .map((value) => String(value).trim())
        .filter(Boolean)
        .slice(0, 30)
    : [];

  if (ingredients.length === 0) {
    return res.status(400).json({
      error: "أضيفي مكوناً واحداً على الأقل.",
    });
  }

  // ========================================
  // User Preferences
  // ========================================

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
        .map((value) => String(value).trim())
        .filter(Boolean)
        .slice(0, 10)
    : ["ملح", "فلفل أسود", "زيت", "ماء", "بهارات أساسية"];

  // ========================================
  // AI Prompt
  // ========================================

  const prompt = `
أنت مساعد طبخ عملي ومبتكر، وتريد مساعدة المستخدم على الاستفادة مما لديه وتقليل هدر الطعام.

أنشئ ${requestedCount} وصفة منزلية مختلفة قدر الإمكان باللغة العربية اعتماداً على مكوناته.

المكونات المتوفرة:
${ingredients.join("، ")}.

أساسيات المطبخ:
${pantryStaples.join("، ")}.

نوع الوجبة:
${mealType}.

الوقت الأقصى:
${maxMinutes >= 999 ? "أي وقت" : `${maxMinutes} دقيقة`}.

التفضيل الغذائي:
${diet}.

قواعد الاقتراحات والتنوع:

- قدم ${requestedCount} وصفة مختلفة قدر الإمكان.
- نوّع بين الأطباق الرئيسية والسندويشات والسلطات والشوربات وأطباق المقلاة والفرن.
- لا تشترط استخدام جميع المكونات في كل وصفة.
- يمكن اقتراح إضافات بسيطة بحد أقصى ${
    allowAdditionalIngredients ? maxExtraIngredients : 0
  } مكونات إضافية.
- لا تكرر الوصفة نفسها باسم مختلف.
- لا تعتبر المكونات الإضافية متوفرة لدى المستخدم.
- اجعل available=true فقط للمكونات المتوفرة فعلاً أو أساسيات المطبخ.
- إذا كان التفضيل نباتياً فلا تستخدم اللحوم أو الأسماك أو الدجاج.
- لا تتجاوز الوقت المحدد.
- اكتب مقادير واضحة وخطوات عملية.
- أعد JSON فقط دون Markdown أو نص إضافي.
`;

  // ========================================
  // Generate Recipes
  // ========================================

  try {
    const ai = new GoogleGenAI({
      apiKey: API_KEY,
    });

    console.log("Generating recipes with Gemini:", MODEL);

    const response = await generateWithRetry(ai, {
      model: MODEL,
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

              steps: {
                type: "ARRAY",
                items: { type: "STRING" },
              },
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

    const responseText = response.text;

    if (!responseText) {
      throw new Error("Gemini returned an empty response.");
    }

    const recipes = JSON.parse(responseText);

    if (!Array.isArray(recipes)) {
      throw new Error("Invalid recipes response.");
    }

    const safeRecipes = recipes
      .slice(0, requestedCount)
      .map((recipe, index) => ({
        id: `ai-${index + 1}`,

        name: String(recipe.name || "وصفة جديدة"),

        description: String(recipe.description || ""),

        minutes: Math.max(1, Number(recipe.minutes) || 20),

        mealType: ["breakfast", "lunch", "dinner", "snack"].includes(
          recipe.mealType,
        )
          ? recipe.mealType
          : "lunch",

        emoji: String(recipe.emoji || "🍲"),

        ingredients: Array.isArray(recipe.ingredients)
          ? recipe.ingredients
              .map((item) => {
                const name = String(
                  typeof item === "string" ? item : item?.name || "",
                ).trim();

                const available =
                  typeof item === "string"
                    ? ingredients.some(
                        (ingredient) =>
                          ingredient.includes(name) ||
                          name.includes(ingredient),
                      )
                    : Boolean(item?.available);

                return {
                  name,
                  available,
                };
              })
              .filter((item) => item.name)
          : [],

        steps: Array.isArray(recipe.steps)
          ? recipe.steps.map(String).slice(0, 12)
          : [],

        tag: "اقتراح ذكي",
      }));

    console.log(`Successfully generated ${safeRecipes.length} recipes.`);

    return res.status(200).json({
      recipes: safeRecipes,
    });
  } catch (error) {
    console.error("Recipe generation failed:", error?.message || error);

    return res.status(502).json({
      error:
        "تعذر توليد الوصفات حالياً. تحققي من المفتاح وحصة الاستخدام ثم حاولي مجدداً.",
    });
  }
});

// ==========================================
// 404 Handler
// ==========================================

app.use("/api", (_req, res) => {
  res.status(404).json({
    error: "API endpoint not found.",
  });
});

// ==========================================
// Global Error Handler
// ==========================================

app.use((error, _req, res, _next) => {
  if (error?.message === "Origin is not allowed by CORS") {
    return res.status(403).json({
      error: "هذا الموقع غير مسموح له بالاتصال بالخادم.",
    });
  }

  if (error instanceof SyntaxError && error.status === 400) {
    return res.status(400).json({
      error: "صيغة البيانات المرسلة غير صحيحة.",
    });
  }

  console.error("Server error:", error);

  return res.status(500).json({
    error: "حدث خطأ غير متوقع في الخادم.",
  });
});

// ==========================================
// Start Server - Render Compatible
// ==========================================

const server = app.listen(PORT, HOST, () => {
  console.log("------------------------------------");
  console.log("Luqma Recipes API started successfully");
  console.log(`Host: ${HOST}`);
  console.log(`Port: ${PORT}`);
  console.log(`Model: ${MODEL}`);
  console.log(`Gemini configured: ${Boolean(API_KEY)}`);
  console.log(`Health: http://localhost:${PORT}/api/health`);
  console.log("------------------------------------");
});

server.on("error", (error) => {
  console.error("Server startup error:", error);
  process.exit(1);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Closing server...");

  server.close(() => {
    console.log("Server closed successfully.");
    process.exit(0);
  });
});
