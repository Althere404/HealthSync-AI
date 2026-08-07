# 🩺 HealthSync AI

HealthSync AI is an AI-powered healthcare platform that automates the analysis of medical laboratory reports. The system extracts biomarkers from uploaded PDF reports, predicts disease risks using Machine Learning, visualizes patient health trends, and generates personalized health recommendations using Google's Gemini AI.

---

## ✨ Features

- 📄 Upload pathology reports in PDF format
- 🔍 Automatic biomarker extraction using OCR
- ✏️ Manual biomarker editing before prediction
- 🤖 Machine Learning based disease prediction
- 📊 Confidence score for every prediction
- 📈 Patient health dashboard with biomarker trend charts
- 📚 Historical report management
- 🧠 AI-generated diet, lifestyle and medical recommendations
- 🗂️ Patient management system
- 🗑️ Report deletion support
- 📱 Responsive React frontend

---

## 🏗️ System Architecture

```
                PDF Report
                     │
                     ▼
            OCR & Text Extraction
                     │
                     ▼
           Biomarker Parsing Engine
                     │
                     ▼
        Biomarker Verification (UI)
                     │
                     ▼
        Machine Learning Prediction
                     │
        ┌────────────┴────────────┐
        ▼                         ▼
 Disease Prediction         Confidence Score
        │
        ▼
 Patient Dashboard
        │
        ├──────────► Trend Analysis
        │
        └──────────► Gemini AI Recommendation
```

---

## 🛠 Tech Stack

### Frontend

- React.js
- React Router
- Axios
- Chart.js

### Backend

- FastAPI
- SQLAlchemy
- SQLite
- Pydantic

### Machine Learning

- Python
- Scikit-learn
- Random Forest Classifier
- SHAP Explainability

### OCR & AI

- EasyOCR
- PDFPlumber
- Google Gemini API

---

## 📂 Project Structure

```
HealthSync-AI
│
├── backend
│   ├── api
│   ├── services
│   ├── database
│   ├── ai
│   ├── ml
│   └── main.py
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── api
│   │   └── layouts
│
├── ocr
│
├── models
│
├── storage
│
└── README.md
```

---

## 🚀 Getting Started

### Clone Repository

```bash
git clone https://github.com/yourusername/HealthSync-AI.git

cd HealthSync-AI
```

---

### Backend

Create virtual environment

```bash
python -m venv .venv
```

Activate

Windows

```bash
.venv\Scripts\activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run backend

```bash
uvicorn backend.app.main:app --reload
```

Backend runs at

```
http://127.0.0.1:8000
```

Swagger Documentation

```
http://127.0.0.1:8000/docs
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Runs at

```
http://localhost:5173
```

---

## 🔄 Workflow

1. Create a patient profile.
2. Upload a medical report (PDF).
3. OCR extracts biomarkers.
4. Review and edit extracted values if needed.
5. Predict disease risk.
6. Save report to patient history.
7. View dashboard with historical trends.
8. Receive AI-powered health recommendations.

---

## 🤖 Machine Learning

Current disease categories include:

- Healthy
- Prediabetes
- Diabetes
- Heart Disease
- Diabetes + Heart Disease

The prediction model uses biomarkers such as:

- BMI
- Blood Glucose
- HbA1c
- Cholesterol
- HDL
- LDL
- Triglycerides
- Blood Pressure
- Creatinine
- CRP
- Age
- Gender

Predictions include confidence scores generated from class probabilities.

---

## 📊 Dashboard

The dashboard provides:

- Prediction summary
- Confidence score
- Biomarker progression charts
- Disease timeline
- Patient report history
- AI health recommendations

---

## 🧠 AI Recommendation Engine

HealthSync AI integrates Google's Gemini API to generate personalized:

- Diet recommendations
- Foods to avoid
- Exercise suggestions
- Lifestyle improvements
- Hydration guidance
- Sleep recommendations
- Follow-up tests
- Warning signs
- Medical advice

---

## 📌 Future Enhancements

- Authentication & Authorization
- Doctor and Patient Portals
- Multi-disease prediction
- Secure PDF storage and retrieval
- Deployment with Docker
- PostgreSQL support
- Explainable AI visualization using SHAP
- X-ray and MRI report support
- Real-time patient monitoring

---

## 👨‍💻 Developed By

**Nishant Singh**

AI-powered Healthcare Analytics Project

Built using React, FastAPI, Machine Learning, OCR and Gemini AI.