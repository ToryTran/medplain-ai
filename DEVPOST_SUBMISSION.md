# HackRift 2026 (AI + Code for Good) — Devpost Submission Copy (`MedPlain AI`)

**Deadline:** December 9, 2026

## Tagline / Elevator Pitch
`Turning complex lab & vital numbers into calm, bilingual plain-language guidance and doctor-visit questions for patients & caregivers.`

## About the Project (Story)
### Inspiration
Patients and elderly caregivers often receive lab numbers (HbA1c, LDL, blood pressure, SpO2) with zero context, causing unnecessary anxiety or missed follow-up questions during short clinic visits.

### What it does
- Evaluates 5 common vitals/labs against public clinical reference ranges (AHA/ACC, ADA, NCEP) with clear visual bars (`NORMAL`, `BORDERLINE`, `HIGH`, `LOW`).
- Uses **Google Gemini 2.5 Flash** (via BYOK, plus an instant **Built-in Clinical Demo Mode** so judges can test with zero setup) to translate results into calm, grade-6 reading-level summaries in **English or Tiếng Việt**.
- Generates **3 practical questions** the patient can bring to their next doctor appointment.

### How we built it
- **Frontend:** Vanilla HTML5, CSS3, ES6 JavaScript (`index.html`, `clinical_ranges.js`, `app.js`) — static and deployable to GitHub Pages with zero backend servers.
- **AI Layer:** `gemini-2.5-flash` structured JSON output (`temperature: 0.3`) paired with deterministic fallback logic.
- **Testing:** Python CLI & `unittest` (`medplain.py`, `test_medplain.py` — 2/2 tests passing), `node --check`, and live Chrome rendering verification.

### Challenges & Limitations
- Strictly educational: never diagnoses conditions or replaces a clinician.
- Reference thresholds are general adult baselines and may differ for specific chronic conditions or pediatric/pregnancy care.

### Built With
`html5`, `css3`, `javascript`, `python`, `google-gemini`
