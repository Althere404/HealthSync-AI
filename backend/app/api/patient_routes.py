# from fastapi import APIRouter, Depends, HTTPException
# from sqlalchemy.orm import Session
# from pydantic import BaseModel

# from backend.app.database.database import get_db
# from backend.app.models.schemas import ReportUpload
# from backend.app.services.patient_service import (
#     create_patient,
#     get_patient,
#     get_patients,
#     add_report,
#     delete_report,
#     get_patient_history,
#     predict_patient_report,
#     get_dashboard_data,
#     get_ai_recommendation,
#     refresh_ai_recommendation,
# )

# class PredictRequest(BaseModel):
#     biomarkers: dict

# router = APIRouter(
#     prefix="/patients",
#     tags=["Patients"],
# )

# @router.post("/")
# def add_patient(
#     name: str,
#     age: int,
#     gender: str,
#     db: Session = Depends(get_db),
# ):
#     return create_patient(db, name, age, gender)

# @router.get("/")
# def patients(db: Session = Depends(get_db)):
#     return get_patients(db)

# @router.get("/{patient_id}")
# def patient(patient_id: int, db: Session = Depends(get_db)):
#     pt = get_patient(db, patient_id)
#     if not pt:
#         raise HTTPException(status_code=404, detail="Patient not found")
#     return pt

# @router.get("/{patient_id}/dashboard")
# def dashboard(patient_id: int, db: Session = Depends(get_db)):
#     data = get_dashboard_data(db, patient_id)
#     if not data:
#         raise HTTPException(status_code=404, detail="Patient not found")
#     return data

# @router.post("/{patient_id}/predict")
# def predict_patient_endpoint(
#     patient_id: int,
#     request: PredictRequest,
#     db: Session = Depends(get_db),
# ):
#     result = predict_patient_report(db, patient_id, request.biomarkers)
#     if not result:
#         raise HTTPException(status_code=404, detail="Patient not found")
#     return result

# @router.post("/{patient_id}/reports")
# def upload_report(
#     patient_id: int,
#     request: ReportUpload,
#     db: Session = Depends(get_db),
# ):
#     report = add_report(
#         db,
#         patient_id,
#         request.report_date,
#         request.biomarkers,
#         request.pdf_url,
#     )
#     if not report:
#         raise HTTPException(status_code=404, detail="Patient not found")
#     return report

# @router.get("/{patient_id}/history")
# def history(patient_id: int, db: Session = Depends(get_db)):
#     return get_patient_history(db, patient_id)

# @router.get("/{patient_id}/recommendation")
# def get_recommendation_endpoint(
#     patient_id: int,
#     db: Session = Depends(get_db),
# ):
#     """
#     Returns the cached recommendation. Does not trigger Gemini API calls.
#     """
#     result = get_ai_recommendation(db, patient_id)
#     if not result:
#         raise HTTPException(status_code=404, detail="Patient not found")
#     return result

# @router.post("/{patient_id}/recommendation/refresh")
# def refresh_recommendation_endpoint(
#     patient_id: int,
#     db: Session = Depends(get_db),
# ):
#     """
#     Generates a new recommendation and updates the database record.
#     """
#     result = refresh_ai_recommendation(db, patient_id)
#     if not result:
#         raise HTTPException(status_code=404, detail="Patient not found")
#     return result

# @router.delete("/reports/{report_id}")
# def remove_report(
#     report_id: int,
#     db: Session = Depends(get_db),
# ):
#     success = delete_report(db, report_id)
#     if not success:
#         raise HTTPException(status_code=404, detail="Report not found")
#     return {"message": "Report deleted successfully"}

from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import PlainTextResponse
from pydantic import BaseModel
from sqlalchemy.orm import Session

from backend.app.database.database import get_db
from backend.app.models.schemas import ReportUpload
from backend.app.services.patient_service import (
    add_report,
    create_patient,
    delete_report,
    get_ai_recommendation,
    get_dashboard_data,
    get_patient,
    get_patient_history,
    get_patients,
    predict_patient_report,
    refresh_ai_recommendation,
)
from ml.data_generation.report_generator import generate_patient_summary_report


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
    return create_patient(db, name, age, gender)

@router.get("/")
def patients(db: Session = Depends(get_db)):
    return get_patients(db)

@router.get("/{patient_id}")
def patient(patient_id: int, db: Session = Depends(get_db)):
    pt = get_patient(db, patient_id)
    if not pt:
        raise HTTPException(status_code=404, detail="Patient not found")
    return pt

@router.get("/{patient_id}/dashboard")
def dashboard(patient_id: int, db: Session = Depends(get_db)):
    data = get_dashboard_data(db, patient_id)
    if not data:
        raise HTTPException(status_code=404, detail="Patient not found")
    return data

@router.post("/{patient_id}/predict")
def predict_patient_endpoint(
    patient_id: int,
    request: PredictRequest,
    db: Session = Depends(get_db),
):
    result = predict_patient_report(db, patient_id, request.biomarkers)
    if not result:
        raise HTTPException(status_code=404, detail="Patient not found")
    return result

@router.post("/{patient_id}/reports")
def upload_report(
    patient_id: int,
    request: ReportUpload,
    db: Session = Depends(get_db),
):
    report = add_report(
        db,
        patient_id,
        request.report_date,
        request.biomarkers,
        request.pdf_url,
    )
    if not report:
        raise HTTPException(status_code=404, detail="Patient not found")
    return report

@router.get("/{patient_id}/history")
def history(patient_id: int, db: Session = Depends(get_db)):
    return get_patient_history(db, patient_id)

@router.get("/{patient_id}/recommendation")
def get_recommendation_endpoint(
    patient_id: int,
    db: Session = Depends(get_db),
):
    result = get_ai_recommendation(db, patient_id)
    if not result:
        raise HTTPException(status_code=404, detail="Patient not found")
    return result

@router.post("/{patient_id}/recommendation/refresh")
def refresh_recommendation_endpoint(
    patient_id: int,
    db: Session = Depends(get_db),
):
    result = refresh_ai_recommendation(db, patient_id)
    if not result:
        raise HTTPException(status_code=404, detail="Patient not found")
    return result

@router.get("/{patient_id}/summary-export")
def export_summary(patient_id: int, db: Session = Depends(get_db)):
    pt = get_patient(db, patient_id)
    if not pt:
        raise HTTPException(status_code=404, detail="Patient not found")

    history = get_patient_history(db, patient_id)
    latest = history[0] if history else None

    biomarkers = latest.biomarkers if latest else {}
    pred_result = predict_patient_report(db, patient_id, biomarkers)
    rec_result = get_ai_recommendation(db, patient_id)
    rec_text = rec_result.get("recommendation") if rec_result else None

    patient_dict = {
        "id": pt.id,
        "name": pt.name,
        "age": pt.age,
        "gender": pt.gender,
    }

    doc_text = generate_patient_summary_report(
        patient=patient_dict,
        biomarkers=biomarkers,
        prediction=pred_result,
        recommendation=rec_text,
    )

    filename = f"healthsync_summary_patient_{pt.id}.txt"
    return PlainTextResponse(
        content=doc_text,
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )

@router.delete("/reports/{report_id}")
def remove_report(
    report_id: int,
    db: Session = Depends(get_db),
):
    success = delete_report(db, report_id)
    if not success:
        raise HTTPException(status_code=404, detail="Report not found")
    return {"message": "Report deleted successfully"}