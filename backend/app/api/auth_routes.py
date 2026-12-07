from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from backend.app.database.database import get_db
from backend.app.database.models import User, Patient
from backend.app.models.schemas import UserRegister, UserLogin, UserOut, TokenResponse
from backend.app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)

@router.post("/register", response_model=TokenResponse)
def register(user_data: UserRegister, db: Session = Depends(get_db)):
    # Check if username or email already exists
    existing_user = db.query(User).filter(
        (User.username == user_data.username.strip()) | (User.email == user_data.email.strip().lower())
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username or email is already registered",
        )

    # 1. Create Patient profile for clinical health records
    new_patient = Patient(
        name=user_data.full_name.strip(),
        age=int(user_data.age),
        gender=user_data.gender.strip().lower(),
    )
    db.add(new_patient)
    db.flush()

    # 2. Create Patient User account linked to patient_id
    hashed = hash_password(user_data.password)
    new_user = User(
        username=user_data.username.strip(),
        email=user_data.email.strip().lower(),
        hashed_password=hashed,
        full_name=user_data.full_name.strip(),
        patient_id=new_patient.id,
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    token = create_access_token(data={"sub": new_user.username, "user_id": new_user.id, "patient_id": new_patient.id})

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": new_user,
    }

@router.post("/login", response_model=TokenResponse)
def login(login_data: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(
        (User.username == login_data.username.strip()) | (User.email == login_data.username.strip().lower())
    ).first()

    if not user or not verify_password(login_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
        )

    # If legacy test user had no patient_id, link to an existing or fallback patient profile
    if not user.patient_id:
        pt = db.query(Patient).filter(Patient.name.ilike(f"%{user.full_name or user.username}%")).first()
        if not pt:
            pt = Patient(name=user.full_name or user.username, age=30, gender="male")
            db.add(pt)
            db.flush()
        user.patient_id = pt.id
        db.commit()
        db.refresh(user)

    token = create_access_token(data={"sub": user.username, "user_id": user.id, "patient_id": user.patient_id})

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": user,
    }

@router.get("/me", response_model=UserOut)
def get_profile(current_user: User = Depends(get_current_user)):
    return current_user