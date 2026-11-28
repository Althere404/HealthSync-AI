from sqlalchemy.orm import Session

from backend.app.database.models import Patient
from backend.app.database.models import HealthReport
from backend.app.services.prediction_service import predict
import pandas as pd
from backend.app.ai.gemini_service import generate_health_recommendation
from pathlib import Path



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

# def predict_patient_report(
#     db: Session,
#     patient_id: int,
#     current_biomarkers: dict,
# ):

#     patient = get_patient(db, patient_id)

#     if patient is None:
#         return None

#     history = get_patient_history(db, patient_id)

#     merged = {}

#     # Latest value from history
#     for report in history:
#         if report.biomarkers:
#             merged.update(report.biomarkers)

#     # Current OCR overrides history
#     merged.update(current_biomarkers)

#     # Patient details
#     merged["age"] = patient.age
#     merged["gender"] = patient.gender

#     # Defaults
#     merged.setdefault("severity", "moderate")
#     merged.setdefault("lifestyle", "average")

#     # Create dataframe for imputation
#     df = pd.DataFrame([merged])

#     numeric_columns = [
#         c for c in df.columns
#         if pd.api.types.is_numeric_dtype(df[c])
#     ]

#     for col in numeric_columns:

#         if pd.isna(df.at[0, col]):

#             values = []

#             for report in history:

#                 if (
#                     report.biomarkers
#                     and col in report.biomarkers
#                     and report.biomarkers[col] is not None
#                 ):
#                     values.append(report.biomarkers[col])

#             if values:
#                 df.at[0, col] = sum(values) / len(values)
#             else:
#                 df.at[0, col] = 0

#     payload = {}

#     for feature in MODEL_FEATURES:

#         for feature in MODEL_FEATURES:

#             if feature in df.columns:

#                 value = df.iloc[0][feature]

#                 if pd.isna(value):
#                     value = 0

#                 # Convert numpy types to native Python types
#                 if hasattr(value, "item"):
#                     value = value.item()

#                 payload[feature] = value

#             else:

#                 if feature in ["severity", "lifestyle"]:
#                     payload[feature] = merged.get(feature)

#                 elif feature == "gender":
#                     payload[feature] = patient.gender

#                 else:
#                     payload[feature] = 0

#     result = predict(payload)
#     # Convert any numpy values in the prediction result
#     result["confidence"] = float(result["confidence"])

#     for disease in result["disease_probabilities"]:
#         result["disease_probabilities"][disease] = float(
#             result["disease_probabilities"][disease]
#         )
#     # result["features_used"] = payload

#     return result



def predict_patient_report(
    db: Session,
    patient_id: int,
    current_biomarkers: dict,
):
    patient = get_patient(db, patient_id)

    if patient is None:
        return None

    history = get_patient_history(db, patient_id)

    merged = {}

    # Reuse previously recorded biomarker values.
    for report in history:
        if report.biomarkers:
            merged.update(report.biomarkers)

    # Current report takes priority.
    merged.update(current_biomarkers or {})

    # Add patient profile information.
    merged["age"] = patient.age
    merged["gender"] = patient.gender

    # Normalize common OCR field names.
    if "total_cholesterol" not in merged:
        merged["total_cholesterol"] = merged.get(
            "total_cholesterol_mg_dl"
        )

    result = predict(merged)

    return result




def create_patient(
    db: Session,
    name: str,
    age: int,
    gender: str,
):

    patient = Patient(
        name=name,
        age=age,
        gender=gender,
    )

    db.add(patient)

    db.commit()

    db.refresh(patient)

    return patient


def get_patients(db: Session):

    return db.query(Patient).all()


def get_patient(
    db: Session,
    patient_id: int,
):

    return (
        db.query(Patient)
        .filter(Patient.id == patient_id)
        .first()
    )


# def add_report(
#     db: Session,
#     patient_id: int,
#     report_date: str,
#     biomarkers: dict,
#     pdf_url: str | None = None,
# ):

#     patient = get_patient(db, patient_id)

#     if patient is None:
#         return None

#     # Use the same logic as the Predict endpoint
#     result = predict_patient_report(
#         db,
#         patient_id,
#         biomarkers,
#     )
#     recommendation = generate_health_recommendation({

#     "patient": {
#         "name": patient.name,
#         "age": patient.age,
#         "gender": patient.gender,
#     },

#     "prediction": result["prediction"],

#     "confidence": result["confidence"],

#     "biomarkers": biomarkers,

#     "previous_reports": len(patient.reports),

# })
#     report = HealthReport(
#         patient_id=patient_id,
#         report_date=report_date,
#         biomarkers=biomarkers,
#         prediction=result["prediction"],
#         confidence=result["confidence"],
#         pdf_url=pdf_url,
#         recommendation=recommendation,
#     )

#     db.add(report)

#     db.commit()
#     # try:
#     #     Path(filepath).unlink(missing_ok=True)
#     # except Exception:
#     #     pass

#     db.refresh(report)

#     return report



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

    result = predict_patient_report(
        db,
        patient_id,
        biomarkers,
    )

    if result and "error" in result:
        prediction_text = (
            "Prediction unavailable: "
            + ", ".join(result["missing_features"])
        )
        confidence = 0.0
        recommendation = None

    else:
        prediction_text = (
            f"Diabetes: {result['diabetes']['prediction']}; "
            f"Cardiovascular history: "
            f"{result['cardiovascular']['prediction']}"
        )
        confidence = 0.0

        recommendation = generate_health_recommendation({
            "patient": {
                "name": patient.name,
                "age": patient.age,
                "gender": patient.gender,
            },
            "prediction": result,
            "biomarkers": biomarkers,
            "previous_reports": len(patient.reports),
        })

    report = HealthReport(
        patient_id=patient_id,
        report_date=report_date,
        biomarkers=biomarkers,
        prediction=prediction_text,
        confidence=confidence,
        pdf_url=pdf_url,
        recommendation=recommendation,
    )

    db.add(report)
    db.commit()
    db.refresh(report)

    return report


def delete_report(db: Session, report_id: int):

    report = db.query(HealthReport).filter(
        HealthReport.id == report_id
    ).first()

    if report is None:
        return False

    db.delete(report)
    db.commit()

    return True


def get_patient_history(
    db: Session,
    patient_id: int,
):

    return (
        db.query(HealthReport)
        .filter(
            HealthReport.patient_id == patient_id
        )
        .all()
    )

def get_dashboard_data(
    db: Session,
    patient_id: int,
):

    patient = get_patient(db, patient_id)

    if patient is None:
        return None

    history = get_patient_history(db, patient_id)

    latest = history[-1] if history else None

    charts = {}
    IGNORE_FIELDS = {"age", "gender"}

    for report in history:

        for key, value in report.biomarkers.items():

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

            "latest_prediction":
                latest.prediction if latest else "None",

            "confidence":
                latest.confidence if latest else 0,

        },

        "history": history,

        "charts": charts,

    }

def get_ai_recommendation(
    db: Session,
    patient_id: int,
):

    patient = get_patient(db, patient_id)

    if patient is None:
        return None

    history = get_patient_history(db, patient_id)

    latest = history[-1] if history else None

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

        "prediction": latest.prediction if latest else None,

        "confidence": float(latest.confidence) if latest else 0,

        "biomarkers": biomarkers,

        "previous_reports": len(history),

    }

    return generate_health_recommendation(payload)