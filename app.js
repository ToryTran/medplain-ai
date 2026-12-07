const PRESETS = {
  borderline_senior: { systolic: 136, diastolic: 86, hba1c: 6.1, ldl: 135, spo2: 96 },
  high_risk: { systolic: 152, diastolic: 94, hba1c: 7.4, ldl: 175, spo2: 92 },
  healthy: { systolic: 114, diastolic: 74, hba1c: 5.3, ldl: 88, spo2: 98 },
};

const presetSelect = document.getElementById("preset-select");
const langSelect = document.getElementById("lang-select");
const btnExplain = document.getElementById("btn-explain");
const apiKeyInput = document.getElementById("gemini-key");

const metricsList = document.getElementById("metrics-list");
const aiSummaryEl = document.getElementById("ai-summary");
const aiQuestionsEl = document.getElementById("ai-questions");
const providerPill = document.getElementById("provider-pill");

const inputs = {
  systolic: document.getElementById("in-sys"),
  diastolic: document.getElementById("in-dia"),
  hba1c: document.getElementById("in-a1c"),
  ldl: document.getElementById("in-ldl"),
  spo2: document.getElementById("in-spo2"),
};

function loadPreset(key) {
  const p = PRESETS[key];
  if (!p) return;
  Object.keys(inputs).forEach((k) => {
    inputs[k].value = p[k];
  });
}

function getValues() {
  return {
    systolic: Number(inputs.systolic.value) || 120,
    diastolic: Number(inputs.diastolic.value) || 80,
    hba1c: Number(inputs.hba1c.value) || 5.5,
    ldl: Number(inputs.ldl.value) || 95,
    spo2: Number(inputs.spo2.value) || 98,
  };
}

function renderMetrics(items) {
  const colorMap = {
    NORMAL: "#10b981",
    BORDERLINE: "#f59e0b",
    HIGH: "#ef4444",
    LOW: "#ef4444",
  };
  metricsList.innerHTML = items
    .map(
      (it) => `<div class="metric-card">
        <div class="metric-top">
          <span class="metric-name">${it.name}: <strong>${it.valueText}</strong></span>
          <span class="status-pill status-${it.status}">${it.status}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${it.pct}%;background:${colorMap[it.status]};"></div>
        </div>
        <p class="metric-note">${it.note}</p>
      </div>`
    )
    .join("");
}

async function callGeminiPlainExplain(items, lang, apiKey) {
  const languageName = lang === "vi" ? "Vietnamese" : "English";
  const prompt = `You are a compassionate health-literacy assistant. Explain these evaluated lab/vital readings in calm, plain ${languageName} (reading level: grade 6, no diagnosis, educational only).
Readings: ${JSON.stringify(items.map(({ name, valueText, status }) => ({ name, valueText, status })))}
Return STRICT JSON with keys:
- "summary": 2-3 calm, easy-to-understand sentences.
- "questions": array of exactly 3 practical questions the patient can ask their doctor.`;

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.3 },
    }),
  });
  if (!res.ok) throw new Error(`Gemini API HTTP ${res.status}`);
  const data = await res.json();
  const parsed = JSON.parse(data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}");
  return {
    provider: "Gemini 2.5 Flash (Live API)",
    summary: parsed.summary || "",
    questions: Array.isArray(parsed.questions) ? parsed.questions.slice(0, 3) : [],
  };
}

async function runExplain() {
  const lang = langSelect.value;
  const items = window.MedPlainEngine.evaluateVitals(getValues(), lang);
  renderMetrics(items);

  btnExplain.disabled = true;
  const apiKey = apiKeyInput.value.trim();

  try {
    const aiOut = apiKey
      ? await callGeminiPlainExplain(items, lang, apiKey)
      : window.MedPlainEngine.buildDemoAiSummary(items, lang);
    providerPill.textContent = aiOut.provider;
    aiSummaryEl.textContent = aiOut.summary;
    aiQuestionsEl.innerHTML = aiOut.questions.map((q) => `<li>${q}</li>`).join("");
  } catch (err) {
    const fb = window.MedPlainEngine.buildDemoAiSummary(items, lang);
    providerPill.textContent = "Offline Fallback";
    aiSummaryEl.textContent = `${fb.summary} (API fallback: ${err.message})`;
    aiQuestionsEl.innerHTML = fb.questions.map((q) => `<li>${q}</li>`).join("");
  } finally {
    btnExplain.disabled = false;
  }
}

presetSelect.addEventListener("change", (e) => {
  loadPreset(e.target.value);
  runExplain();
});
langSelect.addEventListener("change", runExplain);
btnExplain.addEventListener("click", runExplain);

loadPreset("borderline_senior");
runExplain();
