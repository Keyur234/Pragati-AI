import os
import sys
import time
from datetime import datetime
from database import engine, SessionLocal
from models import (
    User, CompetencyDomain, Competency, RoleBenchmark,
    OfficerCompetency, Document, DocumentChunk, Quiz,
    QuizQuestion, QuizAttempt, IGOTCourse
)

def print_separator(title="", width=88):
    if title:
        padding = max(2, (width - len(title) - 2) // 2)
        print("\n" + "=" * padding + f" {title} " + "=" * padding)
    else:
        print("=" * width)

def print_table(headers, rows, col_widths=None):
    if not rows:
        print("  (No records found)")
        return
    if not col_widths:
        col_widths = [max(len(str(h)), max(len(str(r[i])) for r in rows)) + 2 for i, h in enumerate(headers)]
    
    header_line = " | ".join(f"{str(h).ljust(col_widths[i])}" for i, h in enumerate(headers))
    sep_line = "-+-".join("-" * col_widths[i] for i in range(len(headers)))
    print(header_line)
    print(sep_line)
    for row in rows:
        print(" | ".join(f"{str(row[i])[:col_widths[i]].ljust(col_widths[i])}" for i in range(len(row))))

def render_db_snapshot():
    print_separator("PRAGATI AI -- LIVE DATABASE OVERVIEW (MoSPI / Mission Karmayogi)", 88)
    print(f"Target Database Engine : {engine.url.drivername.upper()} ({engine.url.host}:{engine.url.port}/{engine.url.database})")
    print(f"Active Status          : LIVE CONNECTED & SYNCHRONIZED")
    print(f"Current Timestamp      : {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

    db = SessionLocal()
    try:
        # Table counts summary
        print_separator("TABLE INVENTORY & RECORD COUNTS", 88)
        table_counts = [
            ("users", "Registered Officers & Personnel", db.query(User).count()),
            ("competency_domains", "Core FRAC Competency Domains", db.query(CompetencyDomain).count()),
            ("competencies", "Granular Competencies (Statistical, Tech, etc.)", db.query(Competency).count()),
            ("role_benchmarks", "Cadre-wise Minimum Pass/Readiness Benchmarks", db.query(RoleBenchmark).count()),
            ("officer_competencies", "Assessed Officer Skill Levels", db.query(OfficerCompetency).count()),
            ("documents", "Ingested MoSPI Survey Manuals & Directives", db.query(Document).count()),
            ("document_chunks", "Clause Chunks for Grounded Synthesis", db.query(DocumentChunk).count()),
            ("quizzes", "Synthesized Grounded Assessments", db.query(Quiz).count()),
            ("quiz_questions", "Scenario Questions with Clause Citations", db.query(QuizQuestion).count()),
            ("quiz_attempts", "Recorded Test Submissions & Pass Flags (>=35%)", db.query(QuizAttempt).count()),
            ("igot_courses", "Accredited Karmayogi Remediation Courses", db.query(IGOTCourse).count()),
        ]
        print_table(["Table Name", "Description", "Total Rows"], table_counts, [22, 48, 12])

        # 1. Users Sample
        print_separator("1. LATEST REGISTERED USERS (users)", 88)
        users = db.query(User).order_by(User.created_at.desc()).limit(6).all()
        user_rows = [
            (u.full_name, u.email, u.employee_id, u.role, f"{u.readiness_score:.1f}%", "YES" if u.certified_status else "NO")
            for u in users
        ]
        print_table(["Full Name", "Email", "Employee ID", "Role / Cadre", "Readiness", "Certified"], user_rows, [16, 28, 18, 20, 10, 10])

        # 2. Documents Sample
        print_separator("2. INGESTED SURVEY MANUALS (documents)", 88)
        docs = db.query(Document).all()
        doc_rows = [
            (d.code or "N/A", d.title[:38] + "...", d.category, f"{d.total_pages} pgs", len(d.chunks))
            for d in docs
        ]
        print_table(["Manual Code", "Title", "Category", "Pages", "Extracted Chunks"], doc_rows, [14, 40, 20, 10, 18])

        # 3. Quiz Attempts Sample
        print_separator("3. RECENT ASSESSMENT ATTEMPTS & 35% CERTIFICATE GATE (quiz_attempts)", 88)
        attempts = db.query(QuizAttempt).order_by(QuizAttempt.completed_at.desc()).limit(6).all()
        attempt_rows = []
        for a in attempts:
            u_name = a.user.full_name if a.user else "Unknown"
            cert_str = "PASSED (Eligible)" if a.can_generate_certificate else "LOCKED (<35%)"
            attempt_rows.append((
                u_name,
                f"{a.score_percentage:.1f}%",
                f"{a.correct_count}/{a.total_questions}",
                cert_str,
                f"+{a.skill_delta_pct:.1f}%" if a.skill_delta_pct else "0%",
                a.completed_at.strftime("%Y-%m-%d %H:%M") if a.completed_at else "N/A"
            ))
        print_table(["Officer", "Score %", "Correct", "Certificate Status", "Skill Delta", "Completed At"], attempt_rows, [16, 10, 10, 20, 12, 18])

        print("\n" + "=" * 88)
        print("FACULTY TIP: Keep this window open side-by-side with the Web Portal (http://localhost:5173).")
        print("When you register a user or complete a quiz, this terminal will reflect it live!")
        print("=" * 88 + "\n")

    finally:
        db.close()

def main():
    watch_mode = "--watch" in sys.argv or "-w" in sys.argv
    if watch_mode:
        print("Starting LIVE WATCH mode (refreshing every 2 seconds)... Press Ctrl+C to exit.")
        time.sleep(1)
        while True:
            os.system("cls" if os.name == "nt" else "clear")
            render_db_snapshot()
            print(">> [LIVE WATCHING POSTGRESQL] Refreshing in 2s... (Press Ctrl+C to stop)")
            time.sleep(2)
    else:
        render_db_snapshot()

if __name__ == "__main__":
    main()
