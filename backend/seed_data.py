import logging
from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
from models import (
    User, CompetencyDomain, Competency, RoleBenchmark, 
    OfficerCompetency, Document, DocumentChunk, Quiz, QuizQuestion, IGOTCourse
)

logger = logging.getLogger("pragati.seed")

def _seed_core(db: Session):
    logger.info("Seeding core MoSPI domains, FRAC benchmarks, manuals, and demo users...")
    domains = {
        "Statistical": CompetencyDomain(
            name="Statistical", 
            description="Survey sampling frames, FSU replacement, CPI weighting formulas, PLFS UPS/CWS classification."
        ),
        "Technical": CompetencyDomain(
            name="Technical", 
            description="CAPI tablet protocols, offline data caching, 15m GPS geo-fencing, and cross-schedule validation."
        ),
        "Digital Governance": CompetencyDomain(
            name="Digital Governance", 
            description="Collection of Statistics Act 2008 compliance, respondent privacy protection, data security."
        ),
        "Behavioural": CompetencyDomain(
            name="Behavioural", 
            description="Field respondent de-escalation, handling survey reluctance, ethical non-leading questioning."
        ),
    }
    db.add_all(domains.values())
    db.flush()

    # 4. Seed Competencies
    comp_cpi = Competency(domain_id=domains["Statistical"].id, name="CPI Formulas & Weighting", topic="Consumer Price Index (CPI) Formulas & Weighting", max_level=5.0)
    comp_samp = Competency(domain_id=domains["Statistical"].id, name="Survey Sampling Protocols", topic="Survey Sampling & Replacement Rules", max_level=5.0)
    comp_capi = Competency(domain_id=domains["Technical"].id, name="CAPI Tablet Auditing", topic="CAPI Tablet Validation & Geo-tagging Audits", max_level=5.0)
    comp_gov = Competency(domain_id=domains["Digital Governance"].id, name="Official Statistics Act 2008", topic="Data Confidentiality & Official Statistics Act", max_level=5.0)
    comp_beh = Competency(domain_id=domains["Behavioural"].id, name="Respondent De-escalation", topic="Field Respondent De-escalation & Survey Ethics", max_level=5.0)

    db.add_all([comp_cpi, comp_samp, comp_capi, comp_gov, comp_beh])
    db.flush()

    # 5. Seed Role Benchmarks
    benchmarks = [
        RoleBenchmark(role_name="FIELD_INVESTIGATOR", competency_id=comp_cpi.id, benchmark_level=4.0),
        RoleBenchmark(role_name="FIELD_INVESTIGATOR", competency_id=comp_samp.id, benchmark_level=4.0),
        RoleBenchmark(role_name="FIELD_INVESTIGATOR", competency_id=comp_capi.id, benchmark_level=4.5),
        RoleBenchmark(role_name="FIELD_INVESTIGATOR", competency_id=comp_gov.id, benchmark_level=3.5),
        RoleBenchmark(role_name="FIELD_INVESTIGATOR", competency_id=comp_beh.id, benchmark_level=4.0),
    ]
    db.add_all(benchmarks)

    # 6. Seed Demo Users
    user_fi = User(
        id="usr_fi_102",
        full_name="Priya Patel",
        email="priya.patel@mospi.gov.in",
        employee_id="MoSPI-FI-2024-8821",
        role="FIELD_INVESTIGATOR",
        designation="Field Investigator (FI) - Grade II",
        department="National Sample Survey Office (NSSO) - FOD",
        region_zone="Western Zone - Ahmedabad",
        experience_years=3,
        readiness_score=82.0,
        certified_status=True
    )
    user_rd = User(
        id="usr_rd_001",
        full_name="Dr. R. K. Sharma, ISS",
        email="dr.rksharma@mospi.gov.in",
        employee_id="MoSPI-RD-ISS-1998",
        role="SUPERVISOR",
        designation="Regional Director & District Supervisor",
        department="Field Operations Division (Western Headquarters)",
        region_zone="Western Zone - Ahmedabad",
        experience_years=18,
        readiness_score=96.0,
        certified_status=True
    )
    db.add_all([user_fi, user_rd])
    db.flush()

    # 7. Seed Initial Officer Competency Proficiencies (matching -1.8 CPI and -1.0 CAPI gap)
    db.add_all([
        OfficerCompetency(user_id=user_fi.id, competency_id=comp_cpi.id, assessed_level=2.2),
        OfficerCompetency(user_id=user_fi.id, competency_id=comp_samp.id, assessed_level=3.5),
        OfficerCompetency(user_id=user_fi.id, competency_id=comp_capi.id, assessed_level=3.5),
        OfficerCompetency(user_id=user_fi.id, competency_id=comp_gov.id, assessed_level=3.8),
        OfficerCompetency(user_id=user_fi.id, competency_id=comp_beh.id, assessed_level=3.2),
    ])

    # 8. Seed Official Documents
    doc_nss = Document(
        id="doc_nss_78",
        title="NSS 78th Round Household Guidelines & Sampling Protocols",
        code="MoSPI/NSS-78/HH-SPEC",
        category="Socio-Economic Surveys",
        total_pages=188,
        published_date="November 2023",
        summary="Sampling frames for First Stage Units (FSUs), hamlet-group selection rules, and substitution procedures in rural blocks.",
        clause_sample="Clause 2.4.1: If selected FSU village is deserted or submerged, substitution must only follow the circular supervisor protocol."
    )
    db.add(doc_nss)
    db.flush()

def _seed_courses(db: Session):
    # 9. Seed Accredited iGOT Courses (16 Official Courses)
    existing_course_ids = {c.id for c in db.query(IGOTCourse).all()}
    courses = [
        # Supervisor Cadre
        IGOTCourse(
            id="igot_sup_01",
            title="Supervisory Inspection & Scrutiny Protocols for FOD Officers",
            provider="NSSTA (TPAC Approved)",
            duration="3.5 Hours",
            competency_addressed="Field Scrutiny & Data Quality Control",
            gap_bridged="Bridges Supervisory Deficit to Level 4.8",
            rating=4.9,
            enrolled_count=1850,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Supervisory", "FOD Inspection", "Data Quality", "NSSTA"]
        ),
        IGOTCourse(
            id="igot_sup_02",
            title="First Stage Unit (FSU) Frame Validation & Replacement Auditing",
            provider="NSSTA (TPAC Approved)",
            duration="2.5 Hours",
            competency_addressed="Sampling Frame Audit & Administrative Governance",
            gap_bridged="Bridges Frame Deficit to Level 4.5",
            rating=4.8,
            enrolled_count=1240,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Supervisory", "Sampling Design", "NSSO", "Compliance"]
        ),
        IGOTCourse(
            id="igot_sup_03",
            title="Division Workforce Capacity Building & Karmayogi Training Deployment",
            provider="Karmayogi Bharat",
            duration="2.0 Hours",
            competency_addressed="Workforce Diagnostics & Skill Gap Remediation",
            gap_bridged="Bridges HR Governance Deficit to Level 4.0",
            rating=4.7,
            enrolled_count=2100,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Supervisory", "Mission Karmayogi", "DoPT", "Capacity Building"]
        ),
        IGOTCourse(
            id="igot_sup_04",
            title="Automated Data Scrutiny & Anomaly Detection in Official Portals",
            provider="MoSPI In-House",
            duration="3.0 Hours",
            competency_addressed="Digital Data Validation & Outlier Verification",
            gap_bridged="Bridges Statistical Validation to Level 4.5",
            rating=4.8,
            enrolled_count=980,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Supervisory", "ESD", "Outlier Audit", "Automation"]
        ),
        # Field Investigator Cadre
        IGOTCourse(
            id="igot_cpi_01",
            title="Advanced Methodologies in CPI Index Calculation & Price Collection",
            provider="NSSTA (TPAC Approved)",
            duration="2.5 Hours",
            competency_addressed="Consumer Price Index (CPI) Formulas & Weighting",
            gap_bridged="Bridges -1.8 Level Deficit to Level 4.0",
            rating=4.8,
            enrolled_count=3420,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Field Investigator", "Price Statistics", "Weighting Protocols", "NSSTA"]
        ),
        IGOTCourse(
            id="igot_capi_02",
            title="Digital Quality Auditing & Error Handling in CAPI Field Tablets",
            provider="Karmayogi Bharat",
            duration="1.5 Hours",
            competency_addressed="CAPI Tablet Validation & Geo-tagging Audits",
            gap_bridged="Bridges -1.0 Level Deficit to Level 4.5",
            rating=4.9,
            enrolled_count=5100,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Field Investigator", "Digital Surveys", "FOD", "Data Quality"]
        ),
        IGOTCourse(
            id="igot_samp_03",
            title="Official Sampling Design & Random FSU Replacement Protocols",
            provider="NSSTA (TPAC Approved)",
            duration="3.0 Hours",
            competency_addressed="Survey Sampling & Replacement Rules",
            gap_bridged="Addresses Advanced FSU Verification",
            rating=4.7,
            enrolled_count=2890,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Field Investigator", "NSSO", "Socio-Economic Surveys", "Sampling"]
        ),
        IGOTCourse(
            id="igot_plfs_05",
            title="Periodic Labour Force Survey (PLFS): Activity Status Determination",
            provider="NSSTA (TPAC Approved)",
            duration="2.5 Hours",
            competency_addressed="PLFS UPS/CWS Classification",
            gap_bridged="Bridges -1.4 Level Deficit to Level 4.2",
            rating=4.9,
            enrolled_count=3950,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Field Investigator", "PLFS", "Employment", "Classification"]
        ),
        IGOTCourse(
            id="igot_asuse_06",
            title="Annual Survey of Unincorporated Enterprises (ASUSE): Schedule 1.0 Audit",
            provider="MoSPI In-House",
            duration="3.0 Hours",
            competency_addressed="Enterprise Financial Records & Balance Sheet Scrutiny",
            gap_bridged="Bridges Enterprise Deficit to Level 4.0",
            rating=4.8,
            enrolled_count=2200,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Field Investigator", "ASUSE", "Enterprise Survey", "Gross Value Added"]
        ),
        IGOTCourse(
            id="igot_hces_07",
            title="Household Consumption Expenditure Survey (HCES): Valuation Protocols",
            provider="NSSTA (TPAC Approved)",
            duration="2.5 Hours",
            competency_addressed="Consumption Expenditure Estimation",
            gap_bridged="Bridges Consumption Deficit to Level 4.0",
            rating=4.7,
            enrolled_count=3100,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Field Investigator", "HCES", "Household Survey", "Valuation"]
        ),
        # Statistical Officers (JSO / SSO)
        IGOTCourse(
            id="igot_stat_08",
            title="Stratified Multi-Stage Sampling & Probability Proportional to Size (PPS)",
            provider="NSSTA (TPAC Approved)",
            duration="4.0 Hours",
            competency_addressed="Advanced Sampling & Estimation Theory",
            gap_bridged="Bridges Statistical Theory to Level 5.0",
            rating=4.9,
            enrolled_count=1650,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Statistical Cadre", "Sampling Theory", "PPS", "JSO / SSO"]
        ),
        IGOTCourse(
            id="igot_stat_09",
            title="National Accounts & Index Number Calculation Fundamentals",
            provider="MoSPI In-House",
            duration="3.0 Hours",
            competency_addressed="Macro-economic Indicators & National Accounts",
            gap_bridged="Bridges National Accounts to Level 4.5",
            rating=4.8,
            enrolled_count=1420,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Statistical Cadre", "National Accounts", "GDP Compilation"]
        ),
        # Governance & Privacy
        IGOTCourse(
            id="igot_gov_04",
            title="Official Statistics Act 2008 & Legal Obligations of Surveyors",
            provider="DoPT",
            duration="1.5 Hours",
            competency_addressed="Data Confidentiality & Official Statistics Act",
            gap_bridged="Governance Certification Level 4.5",
            rating=4.8,
            enrolled_count=6400,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["All Cadres", "DoPT", "Legal Mandates", "Ethics"]
        ),
        IGOTCourse(
            id="igot_gov_10",
            title="Digital Personal Data Protection (DPDP) Act Compliance in Surveys",
            provider="Karmayogi Bharat",
            duration="2.0 Hours",
            competency_addressed="Citizen Privacy & Data Protection Compliance",
            gap_bridged="Bridges Privacy Compliance to Level 4.5",
            rating=4.9,
            enrolled_count=4800,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["All Cadres", "DPDP Act", "Digital Governance", "Privacy"]
        ),
        IGOTCourse(
            id="igot_beh_11",
            title="Field Respondent De-escalation & Interview Ethics",
            provider="DoPT",
            duration="1.5 Hours",
            competency_addressed="Respondent De-escalation & Survey Ethics",
            gap_bridged="Bridges Behavioural Deficit to Level 4.0",
            rating=4.7,
            enrolled_count=5600,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["All Cadres", "Field Communication", "Ethics", "De-escalation"]
        ),
        IGOTCourse(
            id="igot_tech_12",
            title="Cybersecurity Best Practices & Mobile Device Management for CAPI",
            provider="Karmayogi Bharat",
            duration="1.5 Hours",
            competency_addressed="Mobile Device Security & Data Encryption",
            gap_bridged="Bridges Device Security to Level 4.5",
            rating=4.8,
            enrolled_count=4200,
            external_url="https://igotkarmayogi.gov.in/",
            tags=["Technical", "Cybersecurity", "CAPI Tablets", "Encryption"]
        ),
    ]

    for c in courses:
        if c.id not in existing_course_ids:
            db.add(c)

    db.commit()
    logger.info(f"Database course seeding complete. Total courses in DB: {db.query(IGOTCourse).count()}")

def seed_database(db: Session):
    Base.metadata.create_all(bind=engine)
    if not db.query(CompetencyDomain).first():
        _seed_core(db)
    else:
        logger.info("Core domains already exist. Checking and updating iGOT courses...")
    _seed_courses(db)

if __name__ == "__main__":
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()
