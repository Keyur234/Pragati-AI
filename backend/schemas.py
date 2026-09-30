from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Dict, Any

# Authentication
class UserLoginRequest(BaseModel):
    email: EmailStr
    password: Optional[str] = "••••••••"
    role: Optional[str] = "FIELD_INVESTIGATOR"
    zone: Optional[str] = "Western Zone - Ahmedabad"

class UserRegisterRequest(BaseModel):
    full_name: str
    email: EmailStr
    role: str = "FIELD_INVESTIGATOR"
    designation: str = "Field Investigator (FI) - Grade II"
    department: Optional[str] = "National Sample Survey Office (NSSO) - FOD"
    region_zone: str = "Western Zone - Ahmedabad"
    employee_id: Optional[str] = None
    password: Optional[str] = None

class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: str
    full_name: str
    email: str
    role: str
    designation: str
    region_zone: str
    readiness_score: float

# Competency & Radar
class RadarPoint(BaseModel):
    domain: str
    current: float
    benchmark: float
    deficit: float
    criticality: str
    topic: str

class RadarResponse(BaseModel):
    officer_name: str
    designation: str
    readiness_score: float
    certified_status: bool
    domains: List[RadarPoint]

# Ingestion
class IngestResponse(BaseModel):
    doc_id: str
    title: str
    category: str
    total_pages: int
    chunks_created: int
    ocr_applied: bool
    status: str = "Ready for grounded assessment synthesis"

# Quiz Generation
class QuizGenerateRequest(BaseModel):
    doc_id: Optional[str] = None
    doc_title: Optional[str] = "NSS 78th Round Household Guidelines & Sampling Protocols"
    subject: Optional[str] = "Official Survey Protocol"
    context_text: Optional[str] = None
    question_count: int = Field(default=10, ge=1, le=25)
    difficulty: str = "SCENARIO" # PROCEDURAL, SCENARIO, MATHEMATICAL
    language: str = "EN" # EN, HI

class TextGenerateRequest(BaseModel):
    subject_title: str
    context_text: str
    question_count: int = Field(default=5, ge=1, le=20)
    difficulty: str = "SCENARIO"
    language: str = "EN"

class OptionSchema(BaseModel):
    id: str
    text: str
    textHindi: Optional[str] = None

class CitationSchema(BaseModel):
    documentTitle: str
    chapter: Optional[str] = None
    page: int = 1
    clause: Optional[str] = None
    rawSnippet: Optional[str] = None

class QuestionSchema(BaseModel):
    id: str
    questionNumber: int
    questionText: str
    questionHindi: Optional[str] = None
    options: List[OptionSchema]
    correctAnswerId: Optional[str] = None # hidden during quiz taking
    explanation: Optional[str] = None
    citation: CitationSchema
    domain: str
    competencyTag: Optional[str] = None

class QuizResponse(BaseModel):
    quiz_id: str
    doc_title: str
    question_count: int
    difficulty: str
    language: str
    questions: List[QuestionSchema]
    llm_generated: bool = False
    llm_model: Optional[str] = None
    subject: Optional[str] = None
    total_pages: Optional[int] = 1
    word_count: Optional[int] = None
    extracted_preview: Optional[str] = None

# Quiz Submission
class AnswerItem(BaseModel):
    question_id: str
    option_id: str

class QuizSubmitRequest(BaseModel):
    quiz_id: str
    time_spent_seconds: int = 300
    answers: Dict[str, str] # question_id -> option_id

class QuizSubmitResponse(BaseModel):
    attempt_id: str
    score_percentage: float
    correct_count: int
    total_questions: int
    passed: bool
    can_generate_certificate: bool # Strict >= 35% criterion
    certificate_token: Optional[str] = None
    skill_delta_pct: float = 18.0
    completed_at: str
    message: str

# Supervisor & Readiness
class DivisionKPI(BaseModel):
    total_active_officers: int
    field_ready_certified: int
    field_ready_pct: float
    at_risk_officers: int
    at_risk_pct: float
    monthly_tests_completed: int
    average_score: float

class HeatmapItem(BaseModel):
    domain: str
    topic: str
    proficiency_pct: float
    status_label: str
    is_bottleneck: bool

class OfficerRosterItemSchema(BaseModel):
    id: str
    name: str
    employee_id: str
    designation: str
    district: str
    readiness_score: float
    status: str
    last_assessment_date: str
    critical_gap_topic: str

class SupervisorReadinessResponse(BaseModel):
    region_zone: str
    supervisor_name: str
    kpi: DivisionKPI
    heatmap: List[HeatmapItem]
    roster: List[OfficerRosterItemSchema]

class DispatchCircularRequest(BaseModel):
    circular_doc_id: Optional[str] = None
    circular_title: str
    target_role: str = "All Field Investigators (Grade I & II)"
    deadline_hours: int = 48

class DispatchCircularResponse(BaseModel):
    dispatch_id: str
    circular_title: str
    target_officers_count: int
    status: str
    message: str
