from typing import Dict, List

from pydantic import BaseModel


class BiomarkerInput(BaseModel):

    age: int
    gender: str

    bmi: float

    fasting_blood_sugar: float
    random_blood_sugar: float
    hba1c: float

    ldl: float
    hdl: float
    triglycerides: float

    systolic_bp: float
    diastolic_bp: float

    creatinine: float
    crp: float

    severity: str = "moderate"
    lifestyle: str = "average"


class PredictionResponse(BaseModel):

    prediction: str

    confidence: float

    risk_level: str

    disease_probabilities: Dict[str, float]

    top_factors: List[dict]

class ReportUpload(BaseModel):

    report_date: str

    biomarkers: dict

    pdf_url: str | None = None


class ReportResponse(BaseModel):

    report_id: int

    prediction: str

    confidence: float