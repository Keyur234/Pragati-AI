import logging
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from config import DATABASE_URL

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("pragati.database")

# Connect to PostgreSQL when DATABASE_URL is configured, with safe fallback to SQLite
if DATABASE_URL:
    try:
        engine = create_engine(DATABASE_URL, echo=False, pool_pre_ping=True)
        with engine.connect() as conn:
            logger.info("Successfully connected to PostgreSQL database.")
    except Exception as e:
        logger.warning(f"PostgreSQL connection error: {e}. Falling back to local SQLite 'pragati_ai.db'")
        engine = create_engine("sqlite:///pragati_ai.db", connect_args={"check_same_thread": False})
else:
    logger.info("DATABASE_URL not set. Using local SQLite 'pragati_ai.db'.")
    engine = create_engine("sqlite:///pragati_ai.db", connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
