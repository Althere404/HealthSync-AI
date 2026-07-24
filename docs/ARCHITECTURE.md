# System Architecture

## High-Level Flow

User Upload
        │
        ▼
 OCR Pipeline
        │
        ▼
 Medical Parser
        │
        ▼
 Feature Engineering
        │
        ▼
 Machine Learning Model
        │
        ▼
 SHAP Explainability
        │
        ▼
 Health Cloud
        │
        ├────────► Prediction History
        ├────────► Trend Dashboard
        └────────► Disease Risk Dashboard

---

## Components

### Frontend

- React
- Chart.js

### Backend

- FastAPI
- Prediction Service
- OCR Service
- Report Service

### ML

- Feature Engineering
- Model Training
- Inference
- SHAP

### Database

- PostgreSQL

### Storage

- PDF Reports
- OCR Results
- Model Files