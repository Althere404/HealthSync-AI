import pandas as pd

from ml.models.model_manager import load_pipeline

pipeline = load_pipeline()


def get_risk_level(confidence):

    if confidence >= 80:
        return "High"

    if confidence >= 50:
        return "Moderate"

    return "Low"


def predict(data):

    df = pd.DataFrame([data])

    probabilities = pipeline.predict_proba(df)[0]

    prediction = str(pipeline.predict(df)[0])

    classes = pipeline.classes_

    probability_map = {
        disease: round(prob * 100, 2)
        for disease, prob in zip(classes, probabilities)
    }

    confidence = float(max(probability_map.values()))

    return {
        "prediction": prediction,
        "confidence": confidence,
        "risk_level": get_risk_level(confidence),
        "disease_probabilities": probability_map,
        "top_factors": [],
    }