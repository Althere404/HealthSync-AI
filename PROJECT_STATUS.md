# HealthSync AI - Project Status

Last Updated: August 2026

## Current Version

v1.0 (Semester Project Completed)

---

# Completed Features

## Patient Management

- Patient CRUD
- Report History
- Report Deletion

## OCR

- PDF Upload
- PDFPlumber Extraction
- EasyOCR Fallback
- Biomarker Parsing

## Prediction

- Random Forest Classifier
- Confidence Score
- Disease Categories
- History-based Missing Value Imputation

## Dashboard

- Summary Cards
- Biomarker Trend Charts
- Disease Timeline
- Patient History

## AI

- Gemini Health Recommendation
- Diet
- Exercise
- Lifestyle
- Medical Advice

## Explainability

- SHAP implemented (UI pending)

---

# Known Issues

- ML model predicts Diabetes + Heart Disease too frequently.
- Feature consistency between OCR and ML needs verification.
- Cloudinary PDF viewing issue.
- Recommendation API called every dashboard load.
- OCR parser works best on predefined report formats.
- UI needs redesign.

---

# Current Tech Stack

Frontend

- React
- Axios
- React Router
- Chart.js

Backend

- FastAPI
- SQLAlchemy
- SQLite

ML

- Scikit-Learn
- Random Forest
- SHAP

AI

- Gemini API

OCR

- EasyOCR
- PDFPlumber