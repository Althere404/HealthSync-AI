from datetime import datetime

from sqlalchemy import JSON, Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from backend.app.database.database import Base, engine


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    age = Column(Integer)
    gender = Column(String)

    # Relationship to health_reports
    reports = relationship(
        "HealthReport",
        back_populates="patient",
        cascade="all, delete-orphan",
    )

    # Relationship to cached lifestyle guidance
    recommendation = relationship(
        "Recommendation",
        back_populates="patient",
        uselist=False,
        cascade="all, delete-orphan",
    )

class HealthReport(Base):
    __tablename__ = "health_reports"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    report_date = Column(String)
    biomarkers = Column(JSON)
    prediction = Column(String, nullable=True)
    confidence = Column(Float, nullable=True)
    pdf_url = Column(String, nullable=True)
    recommendation = Column(JSON, nullable=True)

    patient = relationship("Patient", back_populates="reports")

class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), unique=True)
    content = Column(Text)
    updated_at = Column(DateTime, default=datetime.utcnow)

    patient = relationship("Patient", back_populates="recommendation")

# Create any missing tables (users, recommendations, etc.) in SQLite
Base.metadata.create_all(bind=engine)

# Backward-compatible alias
Report = HealthReport