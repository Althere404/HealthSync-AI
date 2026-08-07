from fastapi import FastAPI

from backend.app.api.routes import router as prediction_router
from backend.app.api.patient_routes import router as patient_router

from backend.app.database.database import Base
from backend.app.database.database import engine
from backend.app.api.report_routes import router as report_router
from backend.app.api.upload_routes import router as upload_router
from fastapi.middleware.cors import CORSMiddleware



Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="HealthSync AI",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(prediction_router)
app.include_router(patient_router)
app.include_router(report_router)
app.include_router(upload_router)

