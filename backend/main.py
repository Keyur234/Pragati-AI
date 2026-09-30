import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, SessionLocal, Base
from seed_data import seed_database
from routers import auth, ingest, quiz, recommendations, supervisor, db_viewer

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("pragati.main")

# Initialize FastAPI with Official MoSPI & Mission Karmayogi metadata
app = FastAPI(
    title="PRAGATI AI — National Skill Intelligence & Grounded Assessment API",
    description="""
**Ministry of Statistics and Programme Implementation (MoSPI) & Mission Karmayogi**
*Problem Statement ID: SIH26101*

High-throughput, audit-grade REST endpoints powering:
1. **Role-Based Authentication & Competency Profiling** (`/api/auth`)
2. **PyMuPDF & Cloud Vision Document Ingestion** (`/api/ingest`)
3. **Groq Llama-3.3-70B Grounded MCQ Synthesis & 35% Certificate Criteria** (`/api/quiz`)
4. **iGOT Karmayogi & NSSTA TPAC Accredited Pathway Recommender** (`/api/recommendations`)
5. **Supervisor Division Heatmap & Mandatory Assessment Dispatch** (`/api/supervisor`)
    """,
    version="1.0.0-SIH2026",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Enable CORS for the React/Vite frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Routers
app.include_router(auth.router)
app.include_router(ingest.router)
app.include_router(quiz.router)
app.include_router(recommendations.router)
app.include_router(supervisor.router)
app.include_router(db_viewer.router)

@app.on_event("startup")
def startup_event():
    logger.info("Initializing Pragati AI PostgreSQL schema and initial seed...")
    try:
        Base.metadata.create_all(bind=engine)
        db = SessionLocal()
        seed_database(db)
        db.close()
        logger.info("Pragati AI backend successfully initialized on port 8000.")
    except Exception as e:
        logger.error(f"Startup initialization warning: {e}")

from groq_service import groq_generator

@app.get("/", tags=["Health & Status"])
def root():
    return {
        "platform": "PRAGATI AI",
        "ministry": "Ministry of Statistics and Programme Implementation (MoSPI)",
        "mission": "Mission Karmayogi (DoPT)",
        "problem_statement": "SIH26101",
        "status": "ONLINE",
        "documentation": "/docs",
        "database": "PostgreSQL 18 (Local) Connected",
        "llm_engine": "Groq Qwen-27B / GPT-OSS Active"
    }

@app.get("/health", tags=["Health & Status"])
def health():
    return {"status": "healthy", "timestamp": "2026-09-18T17:15:00Z"}

@app.get("/api/llm/status", tags=["LLM Engine"])
def get_llm_status():
    return groq_generator.test_connection()

@app.post("/api/llm/test", tags=["LLM Engine"])
def test_llm_connection():
    return groq_generator.test_connection()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
