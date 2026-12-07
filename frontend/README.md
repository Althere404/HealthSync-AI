# HealthSync AI — Longitudinal Health Pattern Recognition & Biomarker Triage

HealthSync AI is a full-stack clinical intelligence platform that pairs dual epidemiological survey machine learning models with real-time SHAP explainability, automated laboratory report OCR extraction, encrypted cloud document storage, and longitudinal biomarker trajectory visualization.

---

### Live Deployments

* **Web Application (Frontend):** [https://health-sync-ai-delta.vercel.app/](https://health-sync-ai-delta.vercel.app/)
* **REST API & Swagger Docs (Backend):** [https://healthsync-ai-api-iauk.onrender.com/docs](https://healthsync-ai-api-iauk.onrender.com/docs)
* **API Health Check:** [https://healthsync-ai-api-iauk.onrender.com/](https://healthsync-ai-api-iauk.onrender.com/)

---

## System Architecture

[ Lab Scans / PDFs ] ──> [ FastAPI OCR Pipeline (pdfplumber / fallback) ]
│
├──> [ Regex Biomarker Parser ]
└──> [ Cloudinary CDN (Encrypted Storage) ]
│
[ React SPA (Vite) ] <─── [ REST API (FastAPI) ] <─── [ SQLite / SQLAlchemy ]
│                               │
├── Auth (JWT / bcrypt)         ├── [ Dual NHANES ML Pipelines ]
├── Interactive Chart.js        │     ├── Diabetes Risk Classifier
├── SHAP Directional Bars       │     └── Cardiovascular History Classifier
└── Clinical Report Export      ├── [ SHAP TreeExplainer Attribution ]
└── [ Clinical Guidance Generator ]


---

## Core Capabilities

* **Dual-Model Epidemiological Survey Inference:** Pre-trained gradient boosted models trained on 9,000+ records from the CDC NHANES 2017–2018 survey cycle to assess diabetes risk patterns (multi-class) and reported cardiovascular history (binary).
* **Transparent SHAP Biomarker Explainability:** Real-time Shapley attributions computed via `shap.TreeExplainer` providing quantitative directional impacts (risk-escalating vs. protective) for individual biomarkers.
* **Automated Clinical Report Ingestion:** Dual-engine OCR extraction via `pdfplumber` and image parsing paired with domain-specific regex heuristics to automatically extract glycated hemoglobin (HbA1c), blood pressure, lipid fractions (total cholesterol, HDL, LDL), and BMI.
* **Encrypted Cloud Document Vault:** Cloudinary CDN integration enabling patients and clinicians to securely upload, inspect, download, and delete diagnostic laboratory scans.
* **Longitudinal Biomarker Trajectory:** Dynamic multi-metric trend visualization with dedicated biomarker palettes, critical threshold tracking, and a collapsible view for extended lipid/vital markers.
* **Patient Authentication & Profile Binding:** Secure JWT access token workflow with salted `bcrypt` password hashing, linking user authentication directly to clinical patient history.
* **Clinical Assessment Export:** On-demand generation and streaming download of formatted clinical summary documents (`healthsync_summary_patient_<id>.txt`) containing demographics, biomarker values, model probabilities, SHAP factors, and lifestyle guidance.

---

## Machine Learning Pipeline & Academic Evaluation

The models are trained strictly on standardized epidemiological population data from the **CDC NHANES 2017–2018** research cohort:

| Diagnostic Model | Dataset Target | Stratified Test Accuracy | Weighted ROC-AUC | Key Clinical Metrics |
| :--- | :--- | :--- | :--- | :--- |
| **Diabetes Model** | Multi-class (`no_diabetes`, `prediabetes`, `diabetes`) | **80.29%** | **0.8415** | Diabetes F1: `0.7339` (Recall: `81.08%`) |
| **Cardiovascular Model** | Binary (`no_reported_history`, `reported_history`) | **85.93%** | **0.7963** | Specificity: `95.45%`, Precision: `32.73%` |

> **Academic Evaluation Notice:** High nominal classification accuracy is influenced by dominant negative classes in natural population surveys. Minority-class sensitivity (such as `prediabetes` recall at 4.95%) accurately reflects natural epidemiological survey skew, demonstrating why clinical triage systems require multi-class ROC-AUC and precision-recall trade-off evaluations rather than raw accuracy alone.

---

## Tech Stack

### Frontend
* **Framework:** React 18, Vite
* **Routing:** React Router v6
* **Data Visualization:** Chart.js, `react-chartjs-2`
* **HTTP Client:** Axios (with request token interceptors)
* **Hosting:** Vercel

### Backend & Machine Learning
* **API Framework:** FastAPI, Uvicorn
* **Database & ORM:** SQLite, SQLAlchemy
* **Security & Auth:** PyJWT, bcrypt, HTTPBearer
* **Machine Learning:** scikit-learn, joblib, SHAP, NumPy, Pandas
* **OCR & Ingestion:** pdfplumber, Pillow, pytesseract / EasyOCR (lazy-loaded)
* **Cloud Storage:** Cloudinary Python SDK
* **Hosting:** Render

---

## Project Structure

HealthSync-AI/
├── backend/
│   └── app/
│       ├── api/
│       │   ├── auth_routes.py         # Registration, login, profile validation
│       │   ├── patient_routes.py      # Patient CRUD, predictions, dashboard, export
│       │   ├── report_routes.py       # Clinical report history endpoints
│       │   ├── routes.py              # Standalone prediction endpoints
│       │   └── upload_routes.py        # Cloudinary upload + OCR parsing pipeline
│       ├── core/
│       │   └── security.py            # Password hashing & JWT generation
│       ├── database/
│       │   ├── database.py            # Engine & session setup
│       │   └── models.py              # SQLAlchemy schemas (User, Patient, HealthReport)
│       ├── models/
│       │   └── schemas.py             # Pydantic request & response schemas
│       ├── services/
│       │   ├── cloudinary_service.py  # Cloudinary file upload & CDN link resolver
│       │   └── patient_service.py     # Aggregation & biomarker retrieval logic
│       └── main.py                    # App entry point, CORS middleware & router mounts
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js                 # Axios instance with auth interceptor
│   │   ├── components/
│   │   │   ├── auth/AuthModal.jsx     # Patient login / signup modal
│   │   │   ├── dashboard/             # TrendCharts, Timeline, Summary, Recommendations
│   │   │   └── layout/Navbar.jsx      # Responsive desktop & mobile header drawer
│   │   ├── pages/
│   │   │   ├── Home.jsx               # Landing portal with feature highlights
│   │   │   ├── Patients.jsx           # Clinical patient directory & creation form
│   │   │   ├── PatientDetails.jsx     # Biomarker editor & SHAP explanation charts
│   │   │   ├── Dashboard.jsx          # Longitudinal charts & clinical summary export
│   │   │   └── ReportCloud.jsx        # Encrypted Cloudinary file management vault
│   │   ├── App.jsx                    # Route declarations
│   │   └── index.css                  # Design system tokens & base styles
│   └── vercel.json                    # Single Page App rewrite rule for Vercel
├── ml/
│   ├── data_generation/
│   │   └── report_generator.py        # Formatted clinical document generator
│   ├── evaluation/
│   │   └── evaluate_model.py          # Precision, recall, F1 & ROC-AUC diagnostics
│   └── explainability/
│       └── shap_explainer.py          # SHAP TreeExplainer attribution module
├── ocr/
│   ├── extractor.py                   # Format dispatcher (PDF vs images)
│   ├── pdf_extractor.py               # Structured pdfplumber text extraction
│   ├── ocr_extractor.py               # Fallback image OCR extraction
│   └── parser.py                      # Clinical biomarker regex parser
├── storage/
│   └── models/                        # Pre-trained .pkl model artifacts
├── requirements.txt                   # Production Python dependencies
└── README.md


---

## Local Setup & Development

### 1. Prerequisites
* Python 3.10+
* Node.js 18+ and npm
* A free [Cloudinary](https://cloudinary.com/) account

### 2. Backend Setup

1. **Clone repository & set up environment:**
   ```bash
   git clone [https://github.com/Althere404/HealthSync-AI.git](https://github.com/Althere404/HealthSync-AI.git)
   cd HealthSync-AI
   python -m venv .venv
Activate the virtual environment:

Windows (PowerShell):

PowerShell
.\.venv\Scripts\Activate.ps1
Linux / macOS:

Bash
source .venv/bin/activate
Install dependencies:

Bash
pip install -r requirements.txt
Configure Environment Variables (.env in repository root):

Code snippet
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET_KEY=healthsync-super-secret-key-2026-production
FRONTEND_URL=http://localhost:5173
Start FastAPI Backend:

Bash
uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
API documentation will be accessible at: http://127.0.0.1:8000/docs

3. Frontend Setup
Navigate to the frontend directory:

Bash
cd frontend
npm install
Configure Local Environment (frontend/.env):

Code snippet
VITE_API_BASE_URL=[http://127.0.0.1:8000](http://127.0.0.1:8000)
Run Vite Development Server:

Bash
npm run dev
Web app will run at: http://localhost:5173/

Academic Research Disclaimer
HealthSync AI is developed as an academic research prototype utilizing population datasets from the National Health and Nutrition Examination Survey (NHANES 2017–2018). Model classifications reflect survey response patterns and reported clinical history. Outputs are designed solely for assistive clinical triage and academic review, not for autonomous medical diagnosis or independent prescription.