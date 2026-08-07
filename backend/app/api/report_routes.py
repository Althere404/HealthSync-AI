from fastapi import APIRouter
from pydantic import BaseModel

from backend.app.services.report_service import analyze_report


class OCRRequest(BaseModel):
    biomarkers: dict


router = APIRouter(
    prefix="/reports",
    tags=["Reports"]
)


@router.post("/analyze")
def analyze(request: OCRRequest):

    return analyze_report(request.biomarkers)