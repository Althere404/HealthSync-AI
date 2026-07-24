# Database Design

## Tables

### Patients

Stores patient information.

---

### Reports

Stores uploaded reports.

One patient can have many reports.

---

### Biomarkers

Stores every extracted laboratory value.

Examples:

- Hemoglobin
- HbA1c
- Glucose
- Cholesterol
- Creatinine

---

### Predictions

Stores prediction history.

Includes:

- Disease probability
- Confidence
- Model version
- Prediction date

---

### SHAP Explanations

Stores explanation generated for each prediction.

---

### Models

Stores metadata about trained machine learning models.

Includes:

- Model version
- Training date
- Dataset version