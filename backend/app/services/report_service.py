from backend.app.services.prediction_service import predict


def analyze_report(biomarkers):

    result = predict(biomarkers)

    return {
        "biomarkers": biomarkers,
        "prediction": result["prediction"],
        "confidence": result["confidence"],
        "risk_level": result["risk_level"],
        "disease_probabilities": result["disease_probabilities"],
    }