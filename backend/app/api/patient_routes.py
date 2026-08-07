import pandas as pd
from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session
from fastapi import HTTPException
from backend.app.services.patient_service import delete_report


from backend.app.database.database import (
    get_db,
)

from backend.app.services.patient_service import get_ai_recommendation


from backend.app.services.patient_service import (
    create_patient,
    get_patient,
    get_patients,
    add_report,
    get_patient_history,
    predict_patient_report,
)
from backend.app.services.patient_service import get_dashboard_data

from backend.app.models.schemas import ReportUpload

from pydantic import BaseModel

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

class PredictRequest(BaseModel):
    biomarkers: dict



router = APIRouter(
    prefix="/patients",
    tags=["Patients"],
)


@router.post("/")
def add_patient(
    name: str,
    age: int,
    gender: str,
    db: Session = Depends(get_db),
):

    return create_patient(
        db,
        name,
        age,
        gender,
    )


@router.get("/")
def patients(
    db: Session = Depends(get_db),
):

    return get_patients(db)

@router.get("/{patient_id}/dashboard")
def dashboard(
    patient_id: int,
    db: Session = Depends(get_db),
):

    return get_dashboard_data(
        db,
        patient_id,
    )



@router.get("/{patient_id}")
def patient(
    patient_id: int,
    db: Session = Depends(get_db),
):

    return get_patient(
        db,
        patient_id,
    )


@router.post("/{patient_id}/predict")
def predict_patient_endpoint(
    patient_id: int,
    request: PredictRequest,
    db: Session = Depends(get_db),
):

    return predict_patient_report(
        db,
        patient_id,
        request.biomarkers,
    )

@router.post("/{patient_id}/reports")
def upload_report(
    patient_id: int,
    request: ReportUpload,
    db: Session = Depends(get_db),
):

    return add_report(
        db,
        patient_id,
        request.report_date,
        request.biomarkers,
        request.pdf_url,
    )


@router.get("/{patient_id}/history")
def history(
    patient_id: int,
    db: Session = Depends(get_db),
):

    return get_patient_history(
        db,
        patient_id,
    )

@router.get("/{patient_id}/recommendation")
def recommendation(
    patient_id: int,
    db: Session = Depends(get_db),
):
    return get_ai_recommendation(
        db,
        patient_id,
    )

@router.delete("/reports/{report_id}")
def remove_report(
    report_id: int,
    db: Session = Depends(get_db),
):

    success = delete_report(db, report_id)

    if not success:
        raise HTTPException(
            status_code=404,
            detail="Report not found",
        )

    return {
        "message": "Report deleted successfully"
    }

