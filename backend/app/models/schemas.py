from typing import Dict, List, Optional
from pydantic import BaseModel

# Patient Auth Schemas
class UserRegister(BaseModel):
    username: str
    email: str
    password: str
    full_name: str
    age: int
    gender: str = "male"

class UserLogin(BaseModel):
    username: str
    password: str

class UserOut(BaseModel):
    id: int
    username: str
    email: str
    full_name: Optional[str] = None
    patient_id: Optional[int] = None

    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut

# Clinical & Prediction Schemas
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
    pdf_url: Optional[str] = None

class ReportResponse(BaseModel):
    report_id: int
    prediction: str
    confidence: float