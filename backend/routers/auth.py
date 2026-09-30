import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from models import User, OfficerCompetency, Competency, RoleBenchmark
from schemas import UserLoginRequest, UserRegisterRequest, AuthResponse, RadarResponse, RadarPoint

router = APIRouter(prefix="/api/auth", tags=["Authentication & Competency Profiling"])

@router.post("/login", response_model=AuthResponse)
def login(payload: UserLoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user:
        # Create default user if not found
        user = User(
            full_name="Priya Patel" if payload.role != "SUPERVISOR" else "Dr. R. K. Sharma",
            email=payload.email,
            employee_id=f"MoSPI-{str(uuid.uuid4())[:8].upper()}",
            role=payload.role or "FIELD_INVESTIGATOR",
            designation="Field Investigator (FI) - Grade II" if payload.role != "SUPERVISOR" else "Regional Director & District Supervisor",
            region_zone=payload.zone or "Western Zone - Ahmedabad",
            readiness_score=82.0 if payload.role != "SUPERVISOR" else 96.0,
            certified_status=True
        )
        db.add(user)
        db.commit()
        db.refresh(user)

    return AuthResponse(
        access_token=f"jwt_token_{user.id}_{user.role}",
        token_type="bearer",
        user_id=user.id,
        full_name=user.full_name,
        email=user.email,
        role=user.role,
        designation=user.designation,
        region_zone=user.region_zone,
        readiness_score=user.readiness_score
    )

@router.post("/register", response_model=AuthResponse)
def register(payload: UserRegisterRequest, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == payload.email).first()
    if existing:
        # Update existing user info to allow smooth re-registration / role changes
        existing.full_name = payload.full_name or existing.full_name
        existing.role = payload.role or existing.role
        existing.designation = payload.designation or existing.designation
        existing.department = payload.department or existing.department
        existing.region_zone = payload.region_zone or existing.region_zone
        if payload.employee_id and payload.employee_id != existing.employee_id:
            other_user = db.query(User).filter(User.employee_id == payload.employee_id, User.id != existing.id).first()
            if not other_user:
                existing.employee_id = payload.employee_id
        db.commit()
        db.refresh(existing)
        return AuthResponse(
            access_token=f"jwt_token_{existing.id}_{existing.role}",
            token_type="bearer",
            user_id=existing.id,
            full_name=existing.full_name,
            email=existing.email,
            role=existing.role,
            designation=existing.designation,
            region_zone=existing.region_zone,
            readiness_score=existing.readiness_score
        )

    emp_id = payload.employee_id or f"MoSPI-{str(uuid.uuid4())[:8].upper()}"
    existing_emp = db.query(User).filter(User.employee_id == emp_id).first()
    if existing_emp:
        emp_id = f"{emp_id}-{str(uuid.uuid4())[:4].upper()}"

    new_user = User(
        full_name=payload.full_name,
        email=payload.email,
        employee_id=emp_id,
        role=payload.role,
        designation=payload.designation,
        department=payload.department or "Field Operations Division (FOD)",
        region_zone=payload.region_zone,
        readiness_score=75.0,
        certified_status=True
    )
    try:
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
    except Exception:
        db.rollback()
        # Fallback with guaranteed unique employee_id
        new_user.employee_id = f"MoSPI-{str(uuid.uuid4())[:8].upper()}"
        db.add(new_user)
        db.commit()
        db.refresh(new_user)

    return AuthResponse(
        access_token=f"jwt_token_{new_user.id}_{new_user.role}",
        token_type="bearer",
        user_id=new_user.id,
        full_name=new_user.full_name,
        email=new_user.email,
        role=new_user.role,
        designation=new_user.designation,
        region_zone=new_user.region_zone,
        readiness_score=new_user.readiness_score
    )

@router.get("/radar", response_model=RadarResponse)
def get_competency_radar(db: Session = Depends(get_db)):
    # Default to Priya Patel
    user = db.query(User).filter(User.role == "FIELD_INVESTIGATOR").first()
    if not user:
        user = User(full_name="Priya Patel", email="priya.patel@mospi.gov.in", employee_id="MoSPI-FI-2024-8821")

    # 4-Domain default points
    domains = [
        RadarPoint(domain="Statistical", current=2.2, benchmark=4.0, deficit=-1.8, criticality="CRITICAL", topic="Consumer Price Index (CPI) Formulas & Weighting"),
        RadarPoint(domain="Technical", current=3.5, benchmark=4.5, deficit=-1.0, criticality="MODERATE", topic="CAPI Tablet Validation & Geo-tagging Audits"),
        RadarPoint(domain="Digital Governance", current=3.8, benchmark=3.5, deficit=0.3, criticality="SUFFICIENT", topic="Data Confidentiality & Official Statistics Act"),
        RadarPoint(domain="Behavioural", current=3.2, benchmark=4.0, deficit=-0.8, criticality="MODERATE", topic="Field Respondent De-escalation & Survey Ethics"),
    ]

    return RadarResponse(
        officer_name=user.full_name,
        designation=user.designation,
        readiness_score=user.readiness_score,
        certified_status=user.certified_status,
        domains=domains
    )
