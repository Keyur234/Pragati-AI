import uuid
from datetime import datetime
from sqlalchemy import Column, String, Integer, Float, Boolean, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from database import Base

def gen_uuid():
    return str(uuid.uuid4())

class User(Base):
    __tablename__ = "users"

    id = Column(String(36), primary_key=True, default=gen_uuid)
    full_name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=True)
    employee_id = Column(String(50), unique=True, index=True, nullable=False)
    role = Column(String(50), default="FIELD_INVESTIGATOR") # FIELD_INVESTIGATOR, SUPERVISOR, JSO, SSO
    designation = Column(String(100), default="Field Investigator (FI) - Grade II")
    department = Column(String(150), default="National Sample Survey Office (NSSO) - FOD")
    region_zone = Column(String(100), default="Western Zone - Ahmedabad")
    experience_years = Column(Integer, default=3)
    readiness_score = Column(Float, default=82.0)
    certified_status = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    competencies = relationship("OfficerCompetency", back_populates="user", cascade="all, delete-orphan")
    attempts = relationship("QuizAttempt", back_populates="user", cascade="all, delete-orphan")

class CompetencyDomain(Base):
    __tablename__ = "competency_domains"

    id = Column(String(36), primary_key=True, default=gen_uuid)
    name = Column(String(50), unique=True, nullable=False) # Statistical, Technical, Digital Governance, Behavioural
    description = Column(Text, nullable=True)

    competencies = relationship("Competency", back_populates="domain")

class Competency(Base):
    __tablename__ = "competencies"

    id = Column(String(36), primary_key=True, default=gen_uuid)
    domain_id = Column(String(36), ForeignKey("competency_domains.id"), nullable=False)
    name = Column(String(150), nullable=False)
    topic = Column(String(150), nullable=False)
    max_level = Column(Float, default=5.0)

    domain = relationship("CompetencyDomain", back_populates="competencies")
    benchmarks = relationship("RoleBenchmark", back_populates="competency")

class RoleBenchmark(Base):
    __tablename__ = "role_benchmarks"

    id = Column(String(36), primary_key=True, default=gen_uuid)
    role_name = Column(String(50), nullable=False) # FIELD_INVESTIGATOR, SUPERVISOR
    competency_id = Column(String(36), ForeignKey("competencies.id"), nullable=False)
    benchmark_level = Column(Float, nullable=False)

    competency = relationship("Competency", back_populates="benchmarks")

class OfficerCompetency(Base):
    __tablename__ = "officer_competencies"

    id = Column(String(36), primary_key=True, default=gen_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    competency_id = Column(String(36), ForeignKey("competencies.id"), nullable=False)
    assessed_level = Column(Float, default=2.5)
    last_assessed_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="competencies")
    competency = relationship("Competency")

class Document(Base):
    __tablename__ = "documents"

    id = Column(String(36), primary_key=True, default=gen_uuid)
    title = Column(String(255), nullable=False)
    code = Column(String(50), nullable=True)
    category = Column(String(100), default="Official Statistics")
    total_pages = Column(Integer, default=1)
    published_date = Column(String(50), default="2024")
    summary = Column(Text, nullable=True)
    clause_sample = Column(Text, nullable=True)
    file_path = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    chunks = relationship("DocumentChunk", back_populates="document", cascade="all, delete-orphan")

class DocumentChunk(Base):
    __tablename__ = "document_chunks"

    id = Column(String(36), primary_key=True, default=gen_uuid)
    document_id = Column(String(36), ForeignKey("documents.id"), nullable=False)
    page_number = Column(Integer, default=1)
    clause_reference = Column(String(100), nullable=True)
    chunk_text = Column(Text, nullable=False)

    document = relationship("Document", back_populates="chunks")

class Quiz(Base):
    __tablename__ = "quizzes"

    id = Column(String(36), primary_key=True, default=gen_uuid)
    document_id = Column(String(36), ForeignKey("documents.id"), nullable=True)
    title = Column(String(255), nullable=False)
    question_count = Column(Integer, default=10)
    difficulty = Column(String(50), default="SCENARIO")
    language = Column(String(10), default="EN")
    created_at = Column(DateTime, default=datetime.utcnow)

    questions = relationship("QuizQuestion", back_populates="quiz", cascade="all, delete-orphan")
    attempts = relationship("QuizAttempt", back_populates="quiz")

class QuizQuestion(Base):
    __tablename__ = "quiz_questions"

    id = Column(String(36), primary_key=True, default=gen_uuid)
    quiz_id = Column(String(36), ForeignKey("quizzes.id"), nullable=False)
    question_number = Column(Integer, nullable=False)
    question_text = Column(Text, nullable=False)
    question_hindi = Column(Text, nullable=True)
    options = Column(JSON, nullable=False) # list of {id, text, textHindi}
    correct_answer_id = Column(String(20), nullable=False)
    explanation = Column(Text, nullable=False)
    citation_doc = Column(String(255), nullable=False)
    citation_chapter = Column(String(255), nullable=True)
    citation_page = Column(Integer, default=1)
    citation_clause = Column(String(150), nullable=True)
    citation_snippet = Column(Text, nullable=True)
    domain = Column(String(50), default="Statistical")
    competency_tag = Column(String(150), nullable=True)

    quiz = relationship("Quiz", back_populates="questions")

class QuizAttempt(Base):
    __tablename__ = "quiz_attempts"

    id = Column(String(36), primary_key=True, default=gen_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    quiz_id = Column(String(36), ForeignKey("quizzes.id"), nullable=False)
    score_percentage = Column(Float, nullable=False)
    correct_count = Column(Integer, nullable=False)
    total_questions = Column(Integer, nullable=False)
    passed = Column(Boolean, default=False)
    can_generate_certificate = Column(Boolean, default=False) # score >= 35%
    time_spent_seconds = Column(Integer, default=0)
    skill_delta_pct = Column(Float, default=18.0)
    user_answers = Column(JSON, nullable=True)
    completed_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="attempts")
    quiz = relationship("Quiz", back_populates="attempts")

class IGOTCourse(Base):
    __tablename__ = "igot_courses"

    id = Column(String(50), primary_key=True)
    title = Column(String(255), nullable=False)
    provider = Column(String(100), default="Karmayogi Bharat")
    duration = Column(String(50), default="2.0 Hours")
    competency_addressed = Column(String(200), nullable=False)
    gap_bridged = Column(String(150), nullable=False)
    rating = Column(Float, default=4.8)
    enrolled_count = Column(Integer, default=1500)
    external_url = Column(String(500), nullable=False)
    tags = Column(JSON, nullable=True)
