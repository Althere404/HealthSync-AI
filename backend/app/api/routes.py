from fastapi import APIRouter

from backend.app.models.schemas import (
    BiomarkerInput,
)

from backend.app.services.prediction_service import (
    predict,
)

router = APIRouter()


@router.get("/health")
def health():

    return {
        "status": "healthy"
    }


@router.get("/model-info")
def model_info():

    return {

        "model": "Random Forest",

        "version": "1.0",

        "supported_diseases": [

            "healthy",

            "prediabetes",

            "diabetes",

            "heart_disease",

            "diabetes_heart"

        ]
    }


@router.post("/predict")
def prediction(

    request: BiomarkerInput

):

    return predict(

        request.model_dump()

    )