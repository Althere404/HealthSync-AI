# import os

# import joblib
# import numpy as np
# import pandas as pd

# # Resolve base directories safely
# BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
# STORAGE_DIR = os.path.join(BASE_DIR, "storage", "models")

# DIABETES_MODEL_PATH = os.path.join(STORAGE_DIR, "diabetes_model.pkl")
# CARDIO_MODEL_PATH = os.path.join(STORAGE_DIR, "cardiovascular_model.pkl")

# # Load trained pipelines safely
# diabetes_pipeline = None
# cardiovascular_pipeline = None

# if os.path.exists(DIABETES_MODEL_PATH):
#     try:
#         diabetes_pipeline = joblib.load(DIABETES_MODEL_PATH)
#     except Exception as e:
#         print(f"[WARN] Failed to load diabetes pipeline: {e}")

# if os.path.exists(CARDIO_MODEL_PATH):
#     try:
#         cardiovascular_pipeline = joblib.load(CARDIO_MODEL_PATH)
#     except Exception as e:
#         print(f"[WARN] Failed to load cardiovascular pipeline: {e}")

# EXPECTED_FEATURES = [
#     "age",
#     "gender",
#     "bmi",
#     "hba1c",
#     "total_cholesterol",
#     "hdl",
#     "systolic_bp",
#     "diastolic_bp",
# ]

# def normalize_gender(gender_val) -> float:
#     if isinstance(gender_val, str):
#         g = gender_val.strip().lower()
#         if g in ["m", "male", "1", 1]:
#             return 1.0  # NHANES Male code
#         elif g in ["f", "female", "2", 2]:
#             return 2.0  # NHANES Female code
#     elif isinstance(gender_val, (int, float)):
#         return float(gender_val)
#     return 1.0

# def run_predictions(patient_data: dict = None, biomarkers: dict = None) -> dict:
#     combined = {}
#     if patient_data:
#         combined.update(patient_data)
#     if biomarkers:
#         combined.update(biomarkers)

#     row = {
#         "age": float(combined.get("age", 45)),
#         "gender": normalize_gender(combined.get("gender", "male")),
#         "bmi": float(combined.get("bmi", 25.0)),
#         "hba1c": float(combined.get("hba1c", combined.get("glycohemoglobin", 5.5))),
#         "total_cholesterol": float(combined.get("total_cholesterol", combined.get("cholesterol", 190.0))),
#         "hdl": float(combined.get("hdl", combined.get("hdl_cholesterol", 50.0))),
#         "systolic_bp": float(combined.get("systolic_bp", combined.get("systolic", 120.0))),
#         "diastolic_bp": float(combined.get("diastolic_bp", combined.get("diastolic", 80.0))),
#     }

#     df_input = pd.DataFrame([row], columns=EXPECTED_FEATURES)

#     # 1. Diabetes Inference
#     diabetes_pred_label = "unknown"
#     diabetes_probs = {}
#     if diabetes_pipeline:
#         try:
#             pred_raw = diabetes_pipeline.predict(df_input)[0]
#             diabetes_pred_label = str(pred_raw)
#             if hasattr(diabetes_pipeline, "predict_proba"):
#                 classes = diabetes_pipeline.classes_
#                 probs = diabetes_pipeline.predict_proba(df_input)[0]
#                 diabetes_probs = {str(c): round(float(p) * 100, 2) for c, p in zip(classes, probs)}
#         except Exception as e:
#             print(f"[ERROR] Diabetes inference error: {e}")

#     # 2. Cardiovascular Inference
#     cardio_pred_label = "unknown"
#     cardio_probs = {}
#     if cardiovascular_pipeline:
#         try:
#             pred_raw = cardiovascular_pipeline.predict(df_input)[0]
#             cardio_pred_label = str(pred_raw)
#             if hasattr(cardiovascular_pipeline, "predict_proba"):
#                 classes = cardiovascular_pipeline.classes_
#                 probs = cardiovascular_pipeline.predict_proba(df_input)[0]
#                 cardio_probs = {str(c): round(float(p) * 100, 2) for c, p in zip(classes, probs)}
#         except Exception as e:
#             print(f"[ERROR] Cardiovascular inference error: {e}")

#     # Top contributing indicators
#     top_factors = []
#     if row["hba1c"] >= 6.5:
#         top_factors.append({"factor": "HbA1c", "value": f"{row['hba1c']}%", "impact": "High (Diabetic range ≥ 6.5%)"})
#     elif row["hba1c"] >= 5.7:
#         top_factors.append({"factor": "HbA1c", "value": f"{row['hba1c']}%", "impact": "Moderate (Prediabetic range 5.7–6.4%)"})

#     if row["systolic_bp"] >= 140 or row["diastolic_bp"] >= 90:
#         top_factors.append({"factor": "Blood Pressure", "value": f"{int(row['systolic_bp'])}/{int(row['diastolic_bp'])} mmHg", "impact": "Hypertension Range"})

#     if row["total_cholesterol"] >= 240:
#         top_factors.append({"factor": "Total Cholesterol", "value": f"{row['total_cholesterol']} mg/dL", "impact": "Elevated (≥ 240 mg/dL)"})

#     if row["bmi"] >= 30:
#         top_factors.append({"factor": "BMI", "value": str(row["bmi"]), "impact": "Obesity range (≥ 30.0)"})

#     available_features = [k for k in EXPECTED_FEATURES if k in combined and combined[k] is not None]
#     missing_features = [k for k in EXPECTED_FEATURES if k not in available_features]

#     disclaimer = (
#         "Statistical estimates based on NHANES 2017-2018 survey data. "
#         "Predictions reflect reported medical questionnaire history, not laboratory-confirmed clinical diagnoses. "
#         "Probabilities must not be treated as diagnostic or clinical risk scores."
#     )

#     return {
#         "status": "success",
#         "diabetes": {
#             "prediction": diabetes_pred_label,
#             "probabilities": diabetes_probs,
#         },
#         "cardiovascular": {
#             "prediction": cardio_pred_label,
#             "probabilities": cardio_probs,
#         },
#         "diabetes_prediction": diabetes_pred_label,
#         "diabetes_probabilities": diabetes_probs,
#         "cardiovascular_prediction": cardio_pred_label,
#         "cardiovascular_probabilities": cardio_probs,
#         "top_factors": top_factors,
#         "missing_features": missing_features,
#         "available_features": available_features,
#         "model_disclaimer": disclaimer,
#     }

# # Backward-compatible wrapper for routes expecting `predict`
# def predict(*args, **kwargs):
#     patient_data = kwargs.get("patient_data", {})
#     biomarkers = kwargs.get("biomarkers", {})

#     if args:
#         if len(args) == 1 and isinstance(args[0], dict):
#             # Could be passed as biomarkers or combined dict
#             biomarkers = args[0]
#         elif len(args) >= 2:
#             patient_data = args[0] if isinstance(args[0], dict) else {}
#             biomarkers = args[1] if isinstance(args[1], dict) else {}

#     return run_predictions(patient_data=patient_data, biomarkers=biomarkers)

import os
import joblib
import pandas as pd
import numpy as np

from ml.explainability.shap_explainer import explain_prediction, get_top_factors

# Resolve paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
STORAGE_DIR = os.path.join(BASE_DIR, "storage", "models")

DIABETES_MODEL_PATH = os.path.join(STORAGE_DIR, "diabetes_model.pkl")
CARDIO_MODEL_PATH = os.path.join(STORAGE_DIR, "cardiovascular_model.pkl")

# Load trained pipelines safely
diabetes_pipeline = None
cardiovascular_pipeline = None

if os.path.exists(DIABETES_MODEL_PATH):
    try:
        diabetes_pipeline = joblib.load(DIABETES_MODEL_PATH)
    except Exception as e:
        print(f"[WARN] Failed to load diabetes pipeline: {e}")

if os.path.exists(CARDIO_MODEL_PATH):
    try:
        cardiovascular_pipeline = joblib.load(CARDIO_MODEL_PATH)
    except Exception as e:
        print(f"[WARN] Failed to load cardiovascular pipeline: {e}")

EXPECTED_FEATURES = [
    "age",
    "bmi",
    "hba1c",
    "total_cholesterol",
    "hdl",
    "systolic_bp",
    "diastolic_bp",
    "gender",
]

def normalize_gender(gender_val) -> float:
    if isinstance(gender_val, str):
        g = gender_val.strip().lower()
        if g in ["m", "male", "1", 1]:
            return 1.0  # NHANES Male
        elif g in ["f", "female", "2", 2]:
            return 2.0  # NHANES Female
    elif isinstance(gender_val, (int, float)):
        return float(gender_val)
    return 1.0

def safe_float(val):
    if val is None or val == "":
        return np.nan
    try:
        f = float(val)
        return np.nan if np.isnan(f) else f
    except (ValueError, TypeError):
        return np.nan

def run_predictions(patient_data: dict = None, biomarkers: dict = None) -> dict:
    combined = {}
    if patient_data:
        combined.update(patient_data)
    if biomarkers:
        combined.update(biomarkers)

    # Missing values default to np.nan so Pipeline SimpleImputer uses learned NHANES medians
    row = {
        "age": safe_float(combined.get("age")),
        "bmi": safe_float(combined.get("bmi")),
        "hba1c": safe_float(combined.get("hba1c", combined.get("glycohemoglobin"))),
        "total_cholesterol": safe_float(combined.get("total_cholesterol", combined.get("cholesterol"))),
        "hdl": safe_float(combined.get("hdl", combined.get("hdl_cholesterol"))),
        "systolic_bp": safe_float(combined.get("systolic_bp", combined.get("systolic"))),
        "diastolic_bp": safe_float(combined.get("diastolic_bp", combined.get("diastolic"))),
        "gender": normalize_gender(combined.get("gender", "male")),
    }

    # If age is completely missing, provide standard adult fallback
    if np.isnan(row["age"]):
        row["age"] = 45.0

    df_input = pd.DataFrame([row], columns=EXPECTED_FEATURES)

    # 1. Diabetes Inference
    diabetes_pred_label = "unknown"
    diabetes_probs = {}
    if diabetes_pipeline:
        try:
            pred_raw = diabetes_pipeline.predict(df_input)[0]
            diabetes_pred_label = str(pred_raw)
            if hasattr(diabetes_pipeline, "predict_proba"):
                classes = diabetes_pipeline.classes_
                probs = diabetes_pipeline.predict_proba(df_input)[0]
                diabetes_probs = {str(c): round(float(p) * 100, 2) for c, p in zip(classes, probs)}
        except Exception as e:
            print(f"[ERROR] Diabetes inference error: {e}")

    # 2. Cardiovascular Inference
    cardio_pred_label = "unknown"
    cardio_probs = {}
    if cardiovascular_pipeline:
        try:
            pred_raw = cardiovascular_pipeline.predict(df_input)[0]
            cardio_pred_label = str(pred_raw)
            if hasattr(cardiovascular_pipeline, "predict_proba"):
                classes = cardiovascular_pipeline.classes_
                probs = cardiovascular_pipeline.predict_proba(df_input)[0]
                cardio_probs = {str(c): round(float(p) * 100, 2) for c, p in zip(classes, probs)}
        except Exception as e:
            print(f"[ERROR] Cardiovascular inference error: {e}")

    # 3. Calculate True SHAP Values
    diabetes_shap = explain_prediction(df_input, "diabetes")
    cardio_shap = explain_prediction(df_input, "cardiovascular")
    top_factors = get_top_factors(df_input, diabetes_pred_label, cardio_pred_label)

    available_features = [k for k, v in row.items() if not pd.isna(v)]
    missing_features = [k for k, v in row.items() if pd.isna(v)]

    disclaimer = (
        "Statistical estimates based on NHANES 2017-2018 survey data. "
        "Predictions reflect reported medical questionnaire history, not laboratory-confirmed clinical diagnoses. "
        "Probabilities must not be treated as diagnostic or clinical risk scores."
    )

    return {
        "status": "success",
        "diabetes": {
            "prediction": diabetes_pred_label,
            "probabilities": diabetes_probs,
        },
        "cardiovascular": {
            "prediction": cardio_pred_label,
            "probabilities": cardio_probs,
        },
        "diabetes_prediction": diabetes_pred_label,
        "diabetes_probabilities": diabetes_probs,
        "cardiovascular_prediction": cardio_pred_label,
        "cardiovascular_probabilities": cardio_probs,
        "shap_explanations": {
            "diabetes": diabetes_shap,
            "cardiovascular": cardio_shap,
        },
        "top_factors": top_factors,
        "missing_features": missing_features,
        "available_features": available_features,
        "model_disclaimer": disclaimer,
    }

def predict(*args, **kwargs):
    patient_data = kwargs.get("patient_data", {})
    biomarkers = kwargs.get("biomarkers", {})

    if args:
        if len(args) == 1 and isinstance(args[0], dict):
            biomarkers = args[0]
        elif len(args) >= 2:
            patient_data = args[0] if isinstance(args[0], dict) else {}
            biomarkers = args[1] if isinstance(args[1], dict) else {}

    return run_predictions(patient_data=patient_data, biomarkers=biomarkers)