const recipes = [
  {
    id: 1,
    name: "شكشوكة سريعة",
    emoji: "🍳",
    time: 15,
    meal: "breakfast",
    diet: "vegetarian",
    desc: "بيض مع طماطم وتوابل بسيطة لفطور دافئ ومشبع.",
    ingredients: ["بيض", "طماطم", "بصل"],
    optional: ["فلفل", "جبن"],
    steps: [
      "قطّع الطماطم والبصل إلى قطع صغيرة.",
      "شوّح البصل بقليل من الزيت، ثم أضف الطماطم والتوابل واتركها حتى تلين.",
      "أضف البيض، وغطّ المقلاة حتى ينضج حسب رغبتك.",
    ],
    tag: "سريعة وسهلة",
  },
  {
    id: 2,
    name: "مكرونة بالطماطم والجبن",
    emoji: "🍝",
    time: 25,
    meal: "lunch",
    diet: "vegetarian",
    desc: "طبق مكرونة بسيط بصلصة طماطم ولمسة جبن.",
    ingredients: ["مكرونة", "طماطم", "جبن"],
    optional: ["ثوم", "بصل"],
    steps: [
      "اسلق المكرونة حسب التعليمات ثم صفّها.",
      "اطبخ الطماطم مع الثوم أو البصل وقليل من الزيت والتوابل.",
      "اخلط المكرونة مع الصلصة وأضف الجبن قبل التقديم.",
    ],
    tag: "اقتصادية",
  },
  {
    id: 3,
    name: "دجاج بالأرز",
    emoji: "🍗",
    time: 40,
    meal: "lunch",
    diet: "highprotein",
    desc: "وجبة منزلية متكاملة بالدجاج والأرز مع بهاراتك المفضلة.",
    ingredients: ["دجاج", "أرز"],
    optional: ["بصل", "طماطم", "جزر"],
    steps: [
      "تبّل الدجاج بالملح والفلفل والبهارات المتوفرة.",
      "حمّر البصل ثم أضف الدجاج وقلّبه حتى يتغير لونه.",
      "أضف الماء واترك الدجاج ينضج، ثم اطبخ الأرز بالمرق حتى يستوي.",
    ],
    tag: "وجبة متكاملة",
  },
  {
    id: 4,
    name: "ساندويتش الجبن والطماطم",
    emoji: "🥪",
    time: 10,
    meal: "snack",
    diet: "vegetarian",
    desc: "خيار خفيف ولذيذ عندما تحتاج شيئاً سريعاً.",
    ingredients: ["خبز", "جبن", "طماطم"],
    optional: ["خس", "زيتون"],
    steps: [
      "قطّع الطماطم إلى شرائح.",
      "ضع الجبن والطماطم داخل الخبز وأضف ما تحب من التوابل.",
      "حمّص الساندويتش في مقلاة أو جهاز التوست إذا رغبت.",
    ],
    tag: "10 دقائق",
  },
  {
    id: 5,
    name: "بطاطس بالبيض",
    emoji: "🥔",
    time: 20,
    meal: "breakfast",
    diet: "vegetarian",
    desc: "مكونات بسيطة تتحول إلى وجبة مشبعة ومناسبة لأي وقت.",
    ingredients: ["بطاطس", "بيض"],
    optional: ["بصل", "جبن"],
    steps: [
      "قطّع البطاطس إلى مكعبات صغيرة واطبخها في مقلاة مع قليل من الزيت.",
      "أضف البصل إن توفر واترك البطاطس حتى تلين وتتحمر.",
      "أضف البيض وحرّك المزيج حتى ينضج، ثم قدّم الطبق.",
    ],
    tag: "مكونات بسيطة",
  },
  {
    id: 6,
    name: "سلطة الدجاج",
    emoji: "🥗",
    time: 15,
    meal: "dinner",
    diet: "highprotein",
    desc: "سلطة مرنة تستفيد من الدجاج والخضار المتوفرة عندك.",
    ingredients: ["دجاج", "طماطم"],
    optional: ["خس", "خيار", "جبن"],
    steps: [
      "استخدم دجاجاً مطهواً مسبقاً وقطّعه إلى قطع مناسبة.",
      "قطّع الخضار المتوفرة وامزجها في وعاء.",
      "أضف الدجاج وتبيلة بسيطة من الليمون والزيت والملح.",
    ],
    tag: "خفيفة",
  },
  {
    id: 7,
    name: "أرز بالخضار",
    emoji: "🍚",
    time: 25,
    meal: "dinner",
    diet: "vegetarian",
    desc: "طريقة سهلة لتحويل الأرز والخضار المتوفرة إلى طبق جانبي أو وجبة.",
    ingredients: ["أرز"],
    optional: ["جزر", "بازلاء", "بصل", "ذرة"],
    steps: [
      "اغسل الأرز وصفّه.",
      "شوّح الخضار المتوفرة مع قليل من الزيت.",
      "أضف الأرز والماء والملح واتركه على نار هادئة حتى ينضج.",
    ],
    tag: "مرنة",
  },
  {
    id: 8,
    name: "عجة الجبن",
    emoji: "🧀",
    time: 12,
    meal: "breakfast",
    diet: "vegetarian",
    desc: "عجة طرية بالبيض والجبن، جاهزة خلال دقائق.",
    ingredients: ["بيض", "جبن"],
    optional: ["بصل", "طماطم", "بقدونس"],
    steps: [
      "اخفق البيض مع الجبن والتوابل.",
      "أضف الخضار المقطعة إن توفرت.",
      "اسكب الخليط في مقلاة مدهونة واتركه حتى يتماسك من الجهتين.",
    ],
    tag: "سريعة",
  },
  {
    id: 9,
    name: "بطاطس مشوية بالجبن",
    emoji: "🧀",
    time: 35,
    meal: "snack",
    diet: "vegetarian",
    desc: "بطاطس طرية مع وجه ذهبي من الجبن.",
    ingredients: ["بطاطس", "جبن"],
    optional: ["فلفل", "بصل"],
    steps: [
      "قطّع البطاطس إلى مكعبات أو شرائح.",
      "تبّلها بقليل من الزيت والملح والفلفل واخبزها حتى تطرى.",
      "أضف الجبن في الدقائق الأخيرة حتى يذوب.",
    ],
    tag: "مقرمشة",
  },
  {
    id: 10,
    name: "مكرونة بالدجاج",
    emoji: "🍝",
    time: 30,
    meal: "dinner",
    diet: "highprotein",
    desc: "مكرونة بالدجاج لوجبة سريعة بطعم غني.",
    ingredients: ["مكرونة", "دجاج"],
    optional: ["جبن", "طماطم", "ثوم"],
    steps: [
      "اسلق المكرونة وصفّها.",
      "قطّع الدجاج إلى قطع صغيرة واطبخه جيداً مع التوابل.",
      "أضف الطماطم أو القليل من ماء السلق، ثم اخلط المكرونة والدجاج وقدّمها.",
    ],
    tag: "غنية بالبروتين",
  },
];
let selected = [];
let currentResults = recipes.slice(0, 6);
const input = document.getElementById("ingredientInput");
const list = document.getElementById("ingredients");
const grid = document.getElementById("recipeGrid");
const normalize = (s) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
function addIngredient(value) {
  const clean = value.trim().replace(/[,،]+$/, "");
  if (!clean) return;
  if (!selected.some((x) => normalize(x) === normalize(clean)))
    selected.push(clean);
  input.value = "";
  renderIngredients();
  document.querySelectorAll(".chip[data-ingredient]").forEach((b) =>
    b.classList.toggle(
      "active",
      selected.some((x) => normalize(x) === normalize(b.dataset.ingredient)),
    ),
  );
}
function renderIngredients() {
  list.innerHTML = "";
  selected.forEach((item, i) => {
    const tag = document.createElement("span");
    tag.className = "ingredient-tag";
    const label = document.createElement("span");
    label.textContent = item;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "حذف " + item);
    remove.onclick = () => {
      selected.splice(i, 1);
      renderIngredients();
      document.querySelectorAll(".chip[data-ingredient]").forEach((b) =>
        b.classList.toggle(
          "active",
          selected.some(
            (x) => normalize(x) === normalize(b.dataset.ingredient),
          ),
        ),
      );
    };
    tag.append(label, remove);
    list.append(tag);
  });
}
function scoreRecipe(r) {
  const all = [...r.ingredients, ...r.optional];
  return selected.reduce(
    (sum, item) =>
      sum +
      (all.some(
        (x) =>
          normalize(x).includes(normalize(item)) ||
          normalize(item).includes(normalize(x)),
      )
        ? 1
        : 0),
    0,
  );
}
function findRecipes() {
  const meal = document.getElementById("mealType").value;
  const time = Number(document.getElementById("timeLimit").value);
  const diet = document.getElementById("diet").value;
  let results = recipes.filter(
    (r) =>
      (meal === "all" || r.meal === meal) &&
      r.time <= time &&
      (diet === "all" || r.diet === diet),
  );
  if (selected.length) {
    results = results
      .map((r) => ({ ...r, score: scoreRecipe(r) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || a.time - b.time);
  }
  currentResults = results;
  renderRecipes(true);
  document.getElementById("resultsTitle").textContent = selected.length
    ? "الوصفات الأقرب لمكوناتك"
    : "وصفات مقترحة لك";
  document.getElementById("resultDescription").textContent = selected.length
    ? "رتبنا النتائج حسب عدد المكونات المتوفرة لديك."
    : "اختر بعض المكونات للحصول على نتائج أكثر ملاءمة.";
  document.getElementById("resultCount").textContent =
    results.length + " وصفات";
}
function renderRecipes(searched = false) {
  grid.innerHTML = "";
  if (!currentResults.length) {
    const e = document.createElement("div");
    e.className = "empty";
    e.innerHTML =
      "<strong>ما لقينا وصفة مطابقة تماماً</strong>جرّب إضافة مكونات أخرى أو غيّر نوع الوجبة والوقت المتاح.";
    grid.append(e);
    return;
  }
  currentResults.forEach((r, i) => {
    const card = document.createElement("article");
    card.className = "recipe-card";
    const art = document.createElement("div");
    art.className =
      "recipe-art " + (i % 3 === 1 ? "alt2" : i % 3 === 2 ? "alt3" : "");
    art.textContent = r.emoji;
    const badge = document.createElement("span");
    badge.className = "art-label";
    badge.textContent = r.tag;
    art.append(badge);
    const body = document.createElement("div");
    body.className = "recipe-body";
    const title = document.createElement("h3");
    title.className = "recipe-title";
    title.textContent = r.name;
    const desc = document.createElement("p");
    desc.className = "recipe-desc";
    desc.textContent = r.desc;
    const meta = document.createElement("div");
    meta.className = "recipe-meta";
    meta.innerHTML =
      "<span>◷ " +
      r.time +
      " دقيقة</span><span>♧ " +
      { breakfast: "فطور", lunch: "غداء", dinner: "عشاء", snack: "خفيفة" }[
        r.meal
      ] +
      "</span>";
    const match = document.createElement("div");
    match.className = "match";
    if (selected.length) {
      const have = r.ingredients.filter((x) =>
        selected.some((y) => normalize(y) === normalize(x)),
      );
      match.textContent =
        "متوفر لديك " +
        have.length +
        " من " +
        r.ingredients.length +
        " مكونات أساسية";
    } else match.textContent = "أضف مكوناتك لمطابقة أدق";
    const btn = document.createElement("button");
    btn.className = "recipe-btn";
    btn.textContent = "شوف الوصفة";
    btn.onclick = () => openRecipe(r);
    body.append(title, desc, meta, match, btn);
    card.append(art, body);
    grid.append(card);
  });
}
function openRecipe(r) {
  document.getElementById("modalTitle").textContent = r.name;
  document.getElementById("modalMeta").textContent = "◷ " + r.time + " دقيقة";
  document.getElementById("modalDesc").textContent = r.desc;
  const ing = document.getElementById("modalIngredients");
  ing.innerHTML = "";
  [
    ...r.ingredients,
    ...r.optional.filter((x) =>
      selected.some((y) => normalize(y) === normalize(x)),
    ),
  ].forEach((x) => {
    const li = document.createElement("li");
    li.textContent =
      x +
      (selected.some((y) => normalize(y) === normalize(x))
        ? " — متوفر عندك"
        : "");
    ing.append(li);
  });
  const steps = document.getElementById("modalSteps");
  steps.innerHTML = "";
  r.steps.forEach((x) => {
    const li = document.createElement("li");
    li.textContent = x;
    steps.append(li);
  });
  document.getElementById("modalBackdrop").classList.add("open");
}
document
  .getElementById("addBtn")
  .addEventListener("click", () => addIngredient(input.value));
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addIngredient(input.value);
  }
});
document
  .querySelectorAll(".chip[data-ingredient]")
  .forEach((b) =>
    b.addEventListener("click", () => addIngredient(b.dataset.ingredient)),
  );
document.getElementById("findBtn").addEventListener("click", findRecipes);
document.getElementById("clearBtn").addEventListener("click", () => {
  selected = [];
  renderIngredients();
  document
    .querySelectorAll(".chip[data-ingredient]")
    .forEach((b) => b.classList.remove("active"));
  currentResults = recipes.slice(0, 6);
  document.getElementById("resultsTitle").textContent = "وصفات ممكن تعجبك";
  document.getElementById("resultDescription").textContent =
    "جرّب البحث بالمكونات الموجودة عندك واكتشف أفكار جديدة.";
  document.getElementById("resultCount").textContent = "6 وصفات مقترحة";
  renderRecipes();
});
document.getElementById("closeModal").onclick = () =>
  document.getElementById("modalBackdrop").classList.remove("open");
document.getElementById("modalBackdrop").addEventListener("click", (e) => {
  if (e.target.id === "modalBackdrop") e.currentTarget.classList.remove("open");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape")
    document.getElementById("modalBackdrop").classList.remove("open");
});
renderRecipes();

/* ===== AI server connection ===== */

(() => {
  const endpointInput = document.getElementById("apiEndpoint");
  const status = document.getElementById("apiStatus");
  const findButton = document.getElementById("findBtn");

  endpointInput.value =
    localStorage.getItem("luqma-api-endpoint") ||
    "https://luqma-gemini-backend.onrender.com/api/recipes";

  document.getElementById("saveEndpoint").addEventListener("click", () => {
    const value = endpointInput.value.trim();
    if (value && !/^https?:\/\//i.test(value)) {
      status.textContent = "أدخل عنواناً يبدأ بـ https:// أو http://";
      return;
    }
    localStorage.setItem("luqma-api-endpoint", value);
    status.textContent = value
      ? "تم حفظ عنوان الخادم على هذا الجهاز."
      : "تم مسح عنوان الخادم المحفوظ.";
  });
  document.addEventListener(
    "click",
    async (event) => {
      if (event.target !== findButton) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const endpoint = endpointInput.value.trim();
      if (!selected.length) {
        status.textContent = "أضيفي مكوناً واحداً على الأقل أولاً.";
        input.focus();
        return;
      }
      if (!endpoint) {
        status.textContent =
          "أضيفي عنوان خادم API أولاً؛ لا يمكن توليد وصفات حقيقية دون اتصال بالخادم.";
        document.querySelector(".api-settings").open = true;
        endpointInput.focus();
        return;
      }
      let url;
      try {
        url = new URL(endpoint);
      } catch {
        status.textContent = "عنوان API غير صحيح.";
        return;
      }
      if (!["https:", "http:"].includes(url.protocol)) {
        status.textContent = "استخدمي عنوان HTTPS أو HTTP صالحاً.";
        return;
      }
      findButton.disabled = true;
      findButton.textContent = "جارٍ ابتكار وصفاتك…";
      status.textContent = "نتواصل مع خادم الذكاء الاصطناعي…";
      try {
        const response = await fetch(url.href, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ingredients: selected,
            mealType: document.getElementById("mealType").value,
            maxMinutes: Number(document.getElementById("timeLimit").value),
            diet: document.getElementById("diet").value,
            language: "ar",
            numberOfRecipes: 10,
            allowAdditionalIngredients: true,
            maxExtraIngredients: 2,
            pantryStaples: ["ملح", "فلفل أسود", "زيت", "ماء"],
            variety: "high",
          }),
        });
        if (!response.ok)
          throw new Error("تعذر الاتصال بالخادم (" + response.status + ").");
        const payload = await response.json();
        const generated = Array.isArray(payload) ? payload : payload.recipes;
        if (!Array.isArray(generated) || !generated.length)
          throw new Error("لم يرجع الخادم وصفات بصيغة JSON صحيحة.");
        currentResults = generated.map((r, i) => {
          const items = Array.isArray(r.ingredients) ? r.ingredients : [];
          const required = items
            .map((x) => (typeof x === "string" ? x : x.name))
            .filter(Boolean);
          const optional = items
            .filter((x) => typeof x === "object" && x.available === false)
            .map((x) => x.name)
            .filter(Boolean);
          return {
            id: "ai-" + i,
            name: String(r.name || "وصفة جديدة"),
            desc: String(r.description || r.desc || ""),
            time: Number(r.minutes || r.time || 20),
            meal: ["breakfast", "lunch", "dinner", "snack"].includes(
              r.mealType || r.meal,
            )
              ? r.mealType || r.meal
              : "lunch",
            diet: "all",
            ingredients: required,
            optional,
            steps: Array.isArray(r.steps) ? r.steps.map(String) : [],
            emoji: String(r.emoji || "🍲"),
            tag: "اقتراح ذكي",
          };
        });
        renderRecipes(true);
        document.getElementById("resultsTitle").textContent =
          "وصفات ابتكرها لك الذكاء الاصطناعي";
        document.getElementById("resultDescription").textContent =
          "10 أفكار متنوعة قدر الإمكان؛ تظهر المكونات الإضافية غير المتوفرة لديك بوضوح.";
        document.getElementById("resultCount").textContent =
          currentResults.length + " وصفات";
        status.textContent = "وصلت الوصفات من الخادم بنجاح.";
      } catch (error) {
        status.textContent =
          "لم ينجح التوليد: " +
          error.message +
          " تأكدي من تشغيل الخادم والسماح بالاتصال من هذا الموقع (CORS).";
      } finally {
        findButton.disabled = false;
        findButton.textContent = "✦ ابتكر وصفاتي بالذكاء الاصطناعي";
      }
    },
    true,
  );
})();
