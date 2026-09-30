from fastapi import APIRouter, Depends
from typing import List, Dict, Any
from sqlalchemy.orm import Session
from database import get_db
from models import IGOTCourse

router = APIRouter(prefix="/api/recommendations", tags=["iGOT Karmayogi Pathway Recommender"])

@router.get("/igot", response_model=List[Dict[str, Any]])
def get_igot_recommendations(db: Session = Depends(get_db)):
    courses = db.query(IGOTCourse).all()
    if not courses:
        return [
            {
                "id": "igot_cpi_01",
                "title": "Advanced Methodologies in CPI Index Calculation & Price Collection",
                "provider": "NSSTA (TPAC Approved)",
                "duration": "2.5 Hours",
                "competency_addressed": "Consumer Price Index (CPI) Formulas & Weighting",
                "gap_bridged": "Bridges -1.8 Level Deficit to Level 4.0",
                "rating": 4.8,
                "enrolled_count": 1420,
                "external_url": "https://igotkarmayogi.gov.in/app/toc/lex_auth_013892_cpi_course/overview",
                "tags": ["MoSPI", "Price Statistics", "Weighting Protocols", "NSSTA"]
            },
            {
                "id": "igot_capi_02",
                "title": "Digital Quality Auditing & Error Handling in CAPI Field Tablets",
                "provider": "Karmayogi Bharat",
                "duration": "1.5 Hours",
                "competency_addressed": "CAPI Tablet Validation & Geo-tagging Audits",
                "gap_bridged": "Bridges -1.0 Level Deficit to Level 4.5",
                "rating": 4.9,
                "enrolled_count": 3100,
                "external_url": "https://igotkarmayogi.gov.in/app/toc/lex_auth_013994_capi_audit/overview",
                "tags": ["Mission Karmayogi", "Digital Surveys", "FOD", "Data Quality"]
            },
            {
                "id": "igot_samp_03",
                "title": "Official Sampling Design & Random FSU Replacement Protocols",
                "provider": "NSSTA (TPAC Approved)",
                "duration": "3.0 Hours",
                "competency_addressed": "Survey Sampling & Replacement Rules",
                "gap_bridged": "Addresses Advanced FSU Verification",
                "rating": 4.7,
                "enrolled_count": 890,
                "external_url": "https://igotkarmayogi.gov.in/app/toc/lex_auth_013778_sampling_design/overview",
                "tags": ["MoSPI", "NSSO", "Socio-Economic Surveys"]
            }
        ]

    return [
        {
            "id": c.id,
            "title": c.title,
            "provider": c.provider,
            "duration": c.duration,
            "competency_addressed": c.competency_addressed,
            "gap_bridged": c.gap_bridged,
            "rating": c.rating,
            "enrolled_count": c.enrolled_count,
            "external_url": c.external_url,
            "tags": c.tags or []
        }
        for c in courses
    ]
