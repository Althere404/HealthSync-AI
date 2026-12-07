import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import backend.app.database.models
from backend.app.api.auth_routes import router as auth_router
from backend.app.api.patient_routes import router as patient_router
from backend.app.api.report_routes import router as report_router
from backend.app.api.routes import router as prediction_router
from backend.app.api.upload_routes import router as upload_router
from backend.app.database.database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="HealthSync AI",
    description="Epidemiological Survey ML Risk & Longitudinal Biomarker System",
    version="1.0.0",
)

# Origins allowed to connect
FRONTEND_URL = os.getenv("FRONTEND_URL", "*")
allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
if FRONTEND_URL and FRONTEND_URL != "*":
    allowed_origins.append(FRONTEND_URL)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if FRONTEND_URL == "*" else allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(prediction_router)
app.include_router(patient_router)
app.include_router(report_router)
app.include_router(upload_router)

@app.get("/")
def health_check():
    return {
        "status": "healthy",
        "service": "HealthSync AI Backend",
        "version": "1.0.0",
    }