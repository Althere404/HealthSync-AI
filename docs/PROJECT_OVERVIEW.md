# HealthSync AI

## Project Title

HealthSync AI: An Explainable Longitudinal Patient Health Pattern Recognition System using OCR and Machine Learning

---

# Project Overview

HealthSync AI is a research-oriented healthcare analytics platform that performs intelligent disease risk prediction by analyzing a patient's historical laboratory reports instead of relying solely on single-report threshold values.

The system combines Optical Character Recognition (OCR), feature engineering, explainable machine learning, and longitudinal trend analysis to identify disease progression patterns across multiple reports.

Unlike conventional health report applications that only display laboratory values, HealthSync AI transforms unstructured medical reports into structured clinical features, analyzes temporal biomarker changes, predicts disease risk, and explains every prediction using Explainable AI (SHAP).

The project is designed as an end-to-end research prototype demonstrating practical applications of Artificial Intelligence in healthcare.

---

# Problem Statement

Medical laboratory reports are typically reviewed individually.

Most existing systems compare each biomarker against its reference range without considering how the patient's health evolves over time.

Many chronic diseases such as diabetes, cardiovascular disease, and chronic kidney disease develop gradually through subtle changes across multiple biomarkers.

Ignoring historical progression may reduce opportunities for early intervention.

HealthSync AI addresses this limitation by learning temporal biomarker progression patterns from historical patient records and estimating disease risk using machine learning.

---

# Objectives

The primary objectives are:

- Extract structured laboratory values from uploaded reports using OCR.
- Store patient reports in a centralized Health Cloud.
- Build longitudinal patient histories.
- Engineer temporal biomarker features.
- Predict disease probabilities using machine learning.
- Explain predictions using SHAP.
- Visualize biomarker trends and disease risk progression.
- Support future offline model retraining using verified datasets.

---

# Target Diseases (Version 1)

- Diabetes
- Heart Disease

Version 2 may include:

- Chronic Kidney Disease
- Stroke

---

# Input Sources

The system accepts:

- PDF laboratory reports
- Scanned report images
- Manual report entry

---

# Output

The system provides:

- Structured laboratory data
- Disease probability scores
- Confidence score
- SHAP explanation
- Biomarker trend graphs
- Historical prediction timeline

---

# Scope

Included

- OCR
- Feature engineering
- Machine learning
- SHAP explainability
- Trend dashboard
- Prediction history
- Cloud report storage

Excluded (Version 1)

- Hospital integration
- Electronic Health Record integration
- Continuous online learning
- Medical image diagnosis (X-ray, CT, MRI)
- Prescription recommendation

---

# Technology Stack

Frontend

- React
- Chart.js

Backend

- FastAPI

Database

- PostgreSQL

Machine Learning

- Python
- Scikit-learn
- Pandas
- NumPy
- SHAP

OCR

- PaddleOCR

Deployment

- Vercel
- Render

---

# Expected Outcomes

The completed system should demonstrate:

- Robust OCR across multiple report layouts.
- Explainable disease prediction.
- Longitudinal patient trend analysis.
- Professional software architecture.
- Practical healthcare AI research implementation.

---

Project Version

v1.0 Research Prototype