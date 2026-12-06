import os
import joblib
import numpy as np
import pandas as pd
import shap

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
STORAGE_DIR = os.path.join(BASE_DIR, "storage", "models")

DIABETES_MODEL_PATH = os.path.join(STORAGE_DIR, "diabetes_model.pkl")
CARDIO_MODEL_PATH = os.path.join(STORAGE_DIR, "cardiovascular_model.pkl")

# Cached models and explainers
_diabetes_pipeline = None
_cardio_pipeline = None
_diabetes_explainer = None
_cardio_explainer = None

FRIENDLY_NAMES = {
    "age": "Age",
    "bmi": "BMI",
    "hba1c": "HbA1c",
    "total_cholesterol": "Total Cholesterol",
    "hdl": "HDL Cholesterol",
    "systolic_bp": "Systolic BP",
    "diastolic_bp": "Diastolic BP",
    "gender": "Gender",
}

FEATURE_UNITS = {
    "age": "yrs",
    "bmi": "kg/m²",
    "hba1c": "%",
    "total_cholesterol": "mg/dL",
    "hdl": "mg/dL",
    "systolic_bp": "mmHg",
    "diastolic_bp": "mmHg",
    "gender": "",
}

def load_explainers():
    global _diabetes_pipeline, _cardio_pipeline, _diabetes_explainer, _cardio_explainer

    if _diabetes_pipeline is None and os.path.exists(DIABETES_MODEL_PATH):
        try:
            _diabetes_pipeline = joblib.load(DIABETES_MODEL_PATH)
            rf_clf = _diabetes_pipeline.named_steps["classifier"]
            _diabetes_explainer = shap.TreeExplainer(rf_clf)
        except Exception as e:
            print(f"[WARN] Failed to initialize diabetes SHAP explainer: {e}")

    if _cardio_pipeline is None and os.path.exists(CARDIO_MODEL_PATH):
        try:
            _cardio_pipeline = joblib.load(CARDIO_MODEL_PATH)
            rf_clf = _cardio_pipeline.named_steps["classifier"]
            _cardio_explainer = shap.TreeExplainer(rf_clf)
        except Exception as e:
            print(f"[WARN] Failed to initialize cardio SHAP explainer: {e}")

def clean_feature_name(raw_name: str) -> str:
    name = raw_name.replace("numeric__", "").replace("categorical__", "")
    if name.startswith("gender_"):
        return "gender"
    return name

def explain_prediction(df_input: pd.DataFrame, model_type: str = "diabetes") -> list:
    """
    Computes SHAP feature importance for a single-row DataFrame.
    model_type: 'diabetes' or 'cardiovascular'
    Returns a sorted list of feature attributions for the predicted class.
    """
    load_explainers()

    pipeline = _diabetes_pipeline if model_type == "diabetes" else _cardio_pipeline
    explainer = _diabetes_explainer if model_type == "diabetes" else _cardio_explainer

    if pipeline is None or explainer is None:
        return []

    try:
        preprocessor = pipeline.named_steps["preprocessor"]
        classifier = pipeline.named_steps["classifier"]

        # Transform raw features using pipeline preprocessor
        transformed_X = preprocessor.transform(df_input)
        raw_feature_names = preprocessor.get_feature_names_out()

        # Determine predicted class index
        predicted_class = classifier.predict(transformed_X)[0]
        classes_list = list(classifier.classes_)
        class_idx = classes_list.index(predicted_class)

        # Compute SHAP values
        shap_raw = explainer.shap_values(transformed_X)

        # Extract values for the target class
        if isinstance(shap_raw, list):
            # List of ndarrays [n_samples, n_features] per class
            values = shap_raw[class_idx][0]
        elif isinstance(shap_raw, np.ndarray) and shap_raw.ndim == 3:
            # Shape (n_samples, n_features, n_classes)
            values = shap_raw[0, :, class_idx]
        elif isinstance(shap_raw, np.ndarray) and shap_raw.ndim == 2:
            values = shap_raw[0]
        else:
            return []

        # Consolidate one-hot encoded features (e.g. gender_1.0, gender_2.0)
        feature_scores = {}
        for raw_feat, score in zip(raw_feature_names, values):
            cleaned = clean_feature_name(raw_feat)
            feature_scores[cleaned] = feature_scores.get(cleaned, 0.0) + float(score)

        results = []
        for feat, shap_val in feature_scores.items():
            orig_val = df_input.iloc[0].get(feat, np.nan)
            unit = FEATURE_UNITS.get(feat, "")

            # Value string formatting
            if feat == "gender":
                val_str = "Male" if orig_val == 1.0 else ("Female" if orig_val == 2.0 else str(orig_val))
            elif pd.isna(orig_val):
                val_str = "Missing (NHANES median used)"
            else:
                val_str = f"{orig_val} {unit}".strip()

            # Plain-English impact description
            friendly = FRIENDLY_NAMES.get(feat, feat.replace("_", " ").title())
            if shap_val > 0.01:
                direction = "Positive"
                impact_text = f"Pushes toward '{predicted_class}' (+{round(shap_val, 3)})"
            elif shap_val < -0.01:
                direction = "Negative"
                impact_text = f"Pushes away from '{predicted_class}' ({round(shap_val, 3)})"
            else:
                direction = "Neutral"
                impact_text = "Minimal contribution to outcome"

            results.append({
                "feature": feat,
                "label": friendly,
                "value": val_str,
                "raw_value": None if pd.isna(orig_val) else orig_val,
                "shap_value": round(float(shap_val), 4),
                "direction": direction,
                "impact": impact_text,
            })

        # Sort by absolute SHAP attribution
        results.sort(key=lambda x: abs(x["shap_value"]), reverse=True)
        return results

    except Exception as e:
        print(f"[ERROR] Failed computing SHAP for {model_type}: {e}")
        return []

def get_top_factors(df_input: pd.DataFrame, diabetes_pred: str, cardio_pred: str) -> list:
    """
    Extracts the highest-impact clinical biomarkers across both models.
    """
    diabetes_shap = explain_prediction(df_input, "diabetes")
    cardio_shap = explain_prediction(df_input, "cardiovascular")

    combined = []

    # Take top 3 factors from diabetes
    for item in diabetes_shap[:3]:
        if abs(item["shap_value"]) >= 0.01:
            combined.append({
                "factor": f"{item['label']} (Diabetes)",
                "value": item["value"],
                "shap_value": item["shap_value"],
                "impact": item["impact"]
            })

    # Take top 2 factors from cardiovascular
    for item in cardio_shap[:2]:
        if abs(item["shap_value"]) >= 0.01:
            combined.append({
                "factor": f"{item['label']} (Cardio)",
                "value": item["value"],
                "shap_value": item["shap_value"],
                "impact": item["impact"]
            })

    return combined

if __name__ == "__main__":
    # Test sample with elevated HbA1c and Blood Pressure
    test_patient = pd.DataFrame([{
        "age": 55.0,
        "bmi": 29.5,
        "hba1c": 6.8,
        "total_cholesterol": 220.0,
        "hdl": 45.0,
        "systolic_bp": 140.0,
        "diastolic_bp": 90.0,
        "gender": 1.0,  # Male
    }])

    print("Testing Diabetes SHAP Explanation:")
    d_res = explain_prediction(test_patient, "diabetes")
    for r in d_res:
        print(f"  {r['label']:<18} Value: {r['value']:<15} SHAP: {r['shap_value']:+.4f} ({r['direction']})")

    print("\nTesting Cardiovascular SHAP Explanation:")
    c_res = explain_prediction(test_patient, "cardiovascular")
    for r in c_res:
        print(f"  {r['label']:<18} Value: {r['value']:<15} SHAP: {r['shap_value']:+.4f} ({r['direction']})")
        