from sqlalchemy import Column
from sqlalchemy import Float
from sqlalchemy import ForeignKey
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy.orm import relationship

from backend.app.database.database import Base
from sqlalchemy import JSON


class Patient(Base):

    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String)

    age = Column(Integer)

    gender = Column(String)

    reports = relationship(
        "HealthReport",
        back_populates="patient",
        cascade="all, delete",
    )


class HealthReport(Base):

    __tablename__ = "health_reports"

    id = Column(Integer, primary_key=True)

    patient_id = Column(
        Integer,
        ForeignKey("patients.id")
    )

    report_date = Column(String)

    biomarkers = Column(JSON)

    prediction = Column(String)

    confidence = Column(Float)

    pdf_url = Column(String, nullable=True)

    recommendation = Column(JSON, nullable=True)

    patient = relationship(
        "Patient",
        back_populates="reports"
    )