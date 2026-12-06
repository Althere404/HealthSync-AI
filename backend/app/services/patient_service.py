from datetime import datetime
import json
from sqlalchemy.orm import Session

from backend.app.database.models import Patient, HealthReport, Recommendation
from backend.app.services.prediction_service import predict
from backend.app.ai.gemini_service import generate_health_recommendation

MODEL_FEATURES = [
    "age",
    "gender",
    "bmi",
    "fasting_blood_sugar",
    "random_blood_sugar",
    "hba1c",
    "ldl",
    "hdl",
    "triglycerides",
    "systolic_bp",
    "diastolic_bp",
    "creatinine",
    "crp",
    "severity",
    "lifestyle",
]

def get_patients(db: Session):
    return db.query(Patient).all()

def get_patient(db: Session, patient_id: int):
    return db.query(Patient).filter(Patient.id == patient_id).first()

def create_patient(db: Session, name: str, age: int, gender: str):
    patient = Patient(name=name, age=age, gender=gender)
    db.add(patient)
    db.commit()
    db.refresh(patient)
    return patient

def get_patient_history(db: Session, patient_id: int):
    # Sort descending so newest reports appear first
    return (
        db.query(HealthReport)
        .filter(HealthReport.patient_id == patient_id)
        .order_by(HealthReport.id.desc())
        .all()
    )

def predict_patient_report(db: Session, patient_id: int, current_biomarkers: dict):
    patient = get_patient(db, patient_id)
    if patient is None:
        return None

    history = get_patient_history(db, patient_id)
    merged = {}

    # Read earlier reports in chronological order so newer history overrides older
    for report in reversed(history):
        if report.biomarkers:
            merged.update(report.biomarkers)

    # Current report takes priority
    merged.update(current_biomarkers or {})

    # Patient profile attributes
    merged["age"] = patient.age
    merged["gender"] = patient.gender

    if "total_cholesterol" not in merged:
        merged["total_cholesterol"] = merged.get("total_cholesterol_mg_dl", 190.0)

    result = predict(merged)
    return result

def calculate_confidence(result: dict) -> float:
    """
    Computes average prediction confidence from the two NHANES models.
    """
    if not result:
        return 0.0

    scores = []
    # Diabetes predicted class probability
    diabetes_data = result.get("diabetes", {})
    diabetes_pred = diabetes_data.get("prediction")
    diabetes_probs = diabetes_data.get("probabilities", {})
    if diabetes_pred in diabetes_probs:
        scores.append(float(diabetes_probs[diabetes_pred]))
    elif diabetes_probs:
        scores.append(max(float(v) for v in diabetes_probs.values()))

    # Cardiovascular predicted class probability
    cardio_data = result.get("cardiovascular", {})
    cardio_pred = cardio_data.get("prediction")
    cardio_probs = cardio_data.get("probabilities", {})
    if cardio_pred in cardio_probs:
        scores.append(float(cardio_probs[cardio_pred]))
    elif cardio_probs:
        scores.append(max(float(v) for v in cardio_probs.values()))

    if scores:
        return round(sum(scores) / len(scores), 1)
    return 0.0

def add_report(
    db: Session,
    patient_id: int,
    report_date: str,
    biomarkers: dict,
    pdf_url: str | None = None,
):
    patient = get_patient(db, patient_id)
    if patient is None:
        return None

    result = predict_patient_report(db, patient_id, biomarkers)

    if result and "error" in result:
        prediction_text = "Prediction unavailable: " + ", ".join(result.get("missing_features", []))
        confidence = 0.0
    elif result and "diabetes" in result and "cardiovascular" in result:
        prediction_text = (
            f"Diabetes: {result['diabetes']['prediction']}; "
            f"Cardiovascular history: {result['cardiovascular']['prediction']}"
        )
        confidence = calculate_confidence(result)
    else:
        prediction_text = "Assessment completed"
        confidence = 0.0

    date_str = str(report_date) if report_date else datetime.utcnow().strftime("%Y-%m-%d")

    report = HealthReport(
        patient_id=patient_id,
        report_date=date_str,
        biomarkers=biomarkers or {},
        prediction=prediction_text,
        confidence=confidence,
        pdf_url=pdf_url,
        recommendation=None,
    )

    db.add(report)
    db.commit()
    db.refresh(report)
    return report

def delete_report(db: Session, report_id: int):
    report = db.query(HealthReport).filter(HealthReport.id == report_id).first()
    if report is None:
        return False
    db.delete(report)
    db.commit()
    return True

def get_dashboard_data(db: Session, patient_id: int):
    patient = get_patient(db, patient_id)
    if patient is None:
        return None

    history = get_patient_history(db, patient_id)
    latest = history[0] if history else None
    charts = {}
    IGNORE_FIELDS = {"age", "gender"}

    for report in reversed(history):
        bm = report.biomarkers or {}
        for key, value in bm.items():
            if key in IGNORE_FIELDS:
                continue
            if isinstance(value, (int, float)):
                charts.setdefault(key, []).append({
                    "date": report.report_date,
                    "value": value,
                })

    return {
        "patient": {
            "id": patient.id,
            "name": patient.name,
            "age": patient.age,
            "gender": patient.gender,
        },
        "summary": {
            "reports": len(history),
            "latest_prediction": latest.prediction if latest else "None",
            "confidence": latest.confidence if latest else 0,
        },
        "history": [
            {
                "id": r.id,
                "report_date": r.report_date,
                "prediction": r.prediction,
                "confidence": r.confidence,
                "biomarkers": r.biomarkers,
                "pdf_url": r.pdf_url
            }
            for r in history
        ],
        "charts": charts,
    }

def get_ai_recommendation(db: Session, patient_id: int):
    patient = get_patient(db, patient_id)
    if patient is None:
        return None

    rec = db.query(Recommendation).filter(Recommendation.patient_id == patient_id).first()
    if rec and rec.content:
        return {
            "status": "success",
            "recommendation": rec.content,
            "updated_at": rec.updated_at.strftime("%Y-%m-%d %H:%M") if rec.updated_at else None,
        }

    return {
        "status": "empty",
        "recommendation": None,
        "updated_at": None,
        "message": "No recommendation cached yet. Click 'Refresh Recommendations' to generate one."
    }

def refresh_ai_recommendation(db: Session, patient_id: int):
    patient = get_patient(db, patient_id)
    if patient is None:
        return None

    history = get_patient_history(db, patient_id)
    latest = history[0] if history else None
    biomarkers = {}

    if latest and latest.biomarkers:
        for key, value in latest.biomarkers.items():
            if hasattr(value, "item"):
                value = value.item()
            biomarkers[key] = value

    payload = {
        "patient": {
            "name": patient.name,
            "age": patient.age,
            "gender": patient.gender,
        },
        "prediction": latest.prediction if latest else "None",
        "confidence": float(latest.confidence) if latest else 0.0,
        "biomarkers": biomarkers,
        "previous_reports": len(history),
    }

    fresh_content = generate_health_recommendation(payload)

    rec = db.query(Recommendation).filter(Recommendation.patient_id == patient_id).first()
    if not rec:
        rec = Recommendation(
            patient_id=patient_id,
            content=fresh_content,
            updated_at=datetime.utcnow()
        )
        db.add(rec)
    else:
        rec.content = fresh_content
        rec.updated_at = datetime.utcnow()

    db.commit()
    db.refresh(rec)

    return {
        "status": "success",
        "recommendation": rec.content,
        "updated_at": rec.updated_at.strftime("%Y-%m-%d %H:%M")
    }