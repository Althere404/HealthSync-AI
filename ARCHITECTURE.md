# HealthSync AI Architecture

                   React Frontend
                          │
                          │
               REST API (FastAPI)
                          │
      ┌───────────────────┼───────────────────┐
      │                   │                   │
      ▼                   ▼                   ▼
   OCR Service      ML Prediction      Gemini AI
      │                   │                   │
      ▼                   ▼                   ▼
 Biomarker Parser    SHAP Explainability Recommendation
      │
      ▼
 SQLite Database

Future

React
      │
FastAPI
      │
PostgreSQL
      │
Redis Cache
      │
Gemini