import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from models import User
from schemas import (
    SupervisorReadinessResponse, DivisionKPI, HeatmapItem, 
    OfficerRosterItemSchema, DispatchCircularRequest, DispatchCircularResponse
)

router = APIRouter(prefix="/api/supervisor", tags=["Supervisor Control Tower & Strategic Heatmaps"])

@router.get("/readiness", response_model=SupervisorReadinessResponse)
def get_division_readiness(zone: str = "Western Zone - Ahmedabad", db: Session = Depends(get_db)):
    kpi = DivisionKPI(
        total_active_officers=64,
        field_ready_certified=52,
        field_ready_pct=81.2,
        at_risk_officers=12,
        at_risk_pct=18.8,
        monthly_tests_completed=342,
        average_score=78.4
    )

    heatmap = [
        HeatmapItem(
            domain="Technical",
            topic="CAPI Tablet Geo-fencing & Offline Scrutiny",
            proficiency_pct=94.0,
            status_label="Exceptional (Certified)",
            is_bottleneck=False
        ),
        HeatmapItem(
            domain="Statistical",
            topic="Survey Sampling Design & FSU Substitution",
            proficiency_pct=78.0,
            status_label="Good (Compliant)",
            is_bottleneck=False
        ),
        HeatmapItem(
            domain="Statistical",
            topic="Consumer Price Index (CPI) Formulas & Weighting",
            proficiency_pct=51.0,
            status_label="CRITICAL DIVISION BOTTLENECK ALERT",
            is_bottleneck=True
        ),
        HeatmapItem(
            domain="Digital Governance",
            topic="Official Statistics Act 2008 & Data Privacy",
            proficiency_pct=88.0,
            status_label="Good (Compliant)",
            is_bottleneck=False
        )
    ]

    roster = [
        OfficerRosterItemSchema(
            id="roster_01",
            name="Priya Patel",
            employee_id="MoSPI-FI-2024-8821",
            designation="Field Investigator - Gr II",
            district="Ahmedabad Urban",
            readiness_score=82.0,
            status="FIELD_READY",
            last_assessment_date="Yesterday",
            critical_gap_topic="CPI Formulas (-1.8)"
        ),
        OfficerRosterItemSchema(
            id="roster_02",
            name="Anil Deshmukh",
            employee_id="MoSPI-FI-2023-4412",
            designation="Field Investigator - Gr I",
            district="Vadodara Rural",
            readiness_score=54.0,
            status="TRAINING_REQUIRED",
            last_assessment_date="3 days ago",
            critical_gap_topic="CAPI Tablet Offline Sync (-2.2)"
        ),
        OfficerRosterItemSchema(
            id="roster_03",
            name="Sunita Rao",
            employee_id="MoSPI-JSO-2022-1102",
            designation="Junior Statistical Officer",
            district="Surat Central",
            readiness_score=91.0,
            status="FIELD_READY",
            last_assessment_date="Today",
            critical_gap_topic="None (Certified Master)"
        ),
        OfficerRosterItemSchema(
            id="roster_04",
            name="Kavita Verma",
            employee_id="MoSPI-FI-2024-9031",
            designation="Field Investigator - Gr II",
            district="Rajkot North",
            readiness_score=58.0,
            status="TRAINING_REQUIRED",
            last_assessment_date="1 week ago",
            critical_gap_topic="CPI Commodity Substitution (-2.0)"
        ),
        OfficerRosterItemSchema(
            id="roster_05",
            name="Manoj Kumar",
            employee_id="MoSPI-SSO-2019-3321",
            designation="Senior Statistical Officer",
            district="Gandhinagar Administrative",
            readiness_score=88.0,
            status="FIELD_READY",
            last_assessment_date="2 days ago",
            critical_gap_topic="FSU Geo-fencing Scrutiny (-0.5)"
        )
    ]

    return SupervisorReadinessResponse(
        region_zone=zone,
        supervisor_name="Dr. R. K. Sharma, ISS",
        kpi=kpi,
        heatmap=heatmap,
        roster=roster
    )

@router.post("/dispatch", response_model=DispatchCircularResponse)
def dispatch_circular_quiz(payload: DispatchCircularRequest):
    dispatch_id = f"DISPATCH-MoSPI-{str(uuid.uuid4())[:8].upper()}"
    return DispatchCircularResponse(
        dispatch_id=dispatch_id,
        circular_title=payload.circular_title,
        target_officers_count=64,
        status="DISPATCHED_ACTIVE",
        message=f"Mandatory 10-question assessment on '{payload.circular_title}' successfully pushed to 64 officers in Western Division with a {payload.deadline_hours}-hour completion deadline."
    )
