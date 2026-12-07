# MedPlain AI

Plain-Language Health Literacy Companion for Patients & Elderly Caregivers (AI + Code for Good).

> **Educational Tool Only:** Uses public clinical reference ranges (AHA/ACC, ADA, NCEP) to explain sample vital/lab numbers in calm, plain English or Vietnamese and prepare doctor questions. Not a medical diagnosis.

## Features
- **Visual Reference Range Evaluator (`clinical_ranges.js` / `medplain.py`):** Instant offline classification (`NORMAL`, `BORDERLINE`, `HIGH`, `LOW`) for Blood Pressure, HbA1c, LDL Cholesterol, and SpO2.
- **Bilingual Plain-Language AI Companion (`Gemini 2.5 Flash` BYOK + Offline Demo Mode):** Translates numbers into calm, grade-6 reading-level summaries in **English** or **Vietnamese** and prepares **3 practical questions to ask a doctor**.
- **Zero Backend / Zero PHI:** Runs 100% locally in-browser; deployable to GitHub Pages.

## Run Tests
```bash
python3 -m unittest -v test_medplain.py
```
