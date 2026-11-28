# import pandas as pd

# from ml.models.model_manager import load_pipeline

# pipeline = load_pipeline()


# def get_risk_level(confidence):

#     if confidence >= 80:
#         return "High"

#     if confidence >= 50:
#         return "Moderate"

#     return "Low"


# def predict(data):

#     df = pd.DataFrame([data])

#     probabilities = pipeline.predict_proba(df)[0]

#     prediction = str(pipeline.predict(df)[0])

#     classes = pipeline.classes_

#     probability_map = {
#         disease: round(prob * 100, 2)
#         for disease, prob in zip(classes, probabilities)
#     }

#     confidence = float(max(probability_map.values()))

#     return {
#         "prediction": prediction,
#         "confidence": confidence,
#         "risk_level": get_risk_level(confidence),
#         "disease_probabilities": probability_map,
#         "top_factors": [],
#     }


from pathlib import Path

import joblib
import pandas as pd

ROOT = Path(__file__).resolve().parents[3]
MODEL_DIR = ROOT / "storage" / "models"

diabetes_pipeline = joblib.load(MODEL_DIR / "diabetes_model.pkl")
cardiovascular_pipeline = joblib.load(MODEL_DIR / "cardiovascular_model.pkl")

FEATURES = [
    "age",
    "gender",
    "bmi",
    "hba1c",
    "total_cholesterol",
    "hdl",
    "systolic_bp",
    "diastolic_bp",
]


def normalize_gender(value):
    if isinstance(value, str):
        value = value.strip().lower()

        if value in ("male", "m"):
            return 1
        if value in ("female", "f"):
            return 2

    if value in (1, 2):
        return value

    return None


# def prepare_input(data):
#     values = {
#         "age": data.get("age"),
#         "gender": normalize_gender(data.get("gender")),
#         "bmi": data.get("bmi"),
#         "hba1c": data.get("hba1c"),
#         "total_cholesterol": data.get(
#             "total_cholesterol",
#             data.get("total_cholesterol_mg_dl")
#         ),
#         "hdl": data.get("hdl"),
#         "systolic_bp": data.get("systolic_bp"),
#         "diastolic_bp": data.get("diastolic_bp"),
#     }

#     return pd.DataFrame([values], columns=FEATURES)


def prepare_input(data):
    values = {
        "age": data.get("age"),
        "gender": normalize_gender(data.get("gender")),
        "bmi": data.get("bmi"),
        "hba1c": data.get("hba1c"),
        "total_cholesterol": data.get("total_cholesterol"),
        "hdl": data.get("hdl"),
        "systolic_bp": data.get("systolic_bp"),
        "diastolic_bp": data.get("diastolic_bp"),
    }

    missing = [name for name, value in values.items() if value is None]

    return pd.DataFrame([values], columns=FEATURES), missing


def predict(data):
    X, missing_features = prepare_input(data)

    if missing_features:
        return {
            "error": "Insufficient biomarker data",
            "missing_features": missing_features,
            "available_features": [
                name for name in FEATURES if name not in missing_features
            ],
        }
    diabetes_prediction = str(diabetes_pipeline.predict(X)[0])
    diabetes_probabilities = diabetes_pipeline.predict_proba(X)[0]

    cardiovascular_prediction = str(cardiovascular_pipeline.predict(X)[0])
    cardiovascular_probabilities = cardiovascular_pipeline.predict_proba(X)[0]

    return {
        "diabetes": {
            "prediction": diabetes_prediction,
            "probabilities": {
                str(label): round(float(prob) * 100, 2)
                for label, prob in zip(
                    diabetes_pipeline.classes_, diabetes_probabilities
                )
            },
        },
        "cardiovascular": {
            "prediction": cardiovascular_prediction,
            "probabilities": {
                str(label): round(float(prob) * 100, 2)
                for label, prob in zip(
                    cardiovascular_pipeline.classes_, cardiovascular_probabilities
                )
            },
        },
        "model_disclaimer": (
            "Research models trained on US self-reported NHANES data. "
            "Outputs are not clinical diagnoses or predictions of "
            "future cardiovascular events."
        ),
        "top_factors": [],
        "missing_features": missing_features,
        "available_features": [
            name for name in FEATURES if name not in missing_features
        ],
    }
