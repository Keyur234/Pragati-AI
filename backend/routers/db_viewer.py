from fastapi import APIRouter, Depends
from fastapi.responses import HTMLResponse
from sqlalchemy.orm import Session
from database import get_db, engine
from models import (
    User, Document, DocumentChunk, Quiz,
    QuizQuestion, QuizAttempt, IGOTCourse,
    CompetencyDomain, Competency, RoleBenchmark
)

router = APIRouter(tags=["Live Database Viewer"])

@router.get("/api/db/data")
def get_db_snapshot(db: Session = Depends(get_db)):
    users = db.query(User).order_by(User.created_at.desc()).all()
    documents = db.query(Document).order_by(Document.created_at.desc()).all()
    attempts = db.query(QuizAttempt).order_by(QuizAttempt.completed_at.desc()).all()
    courses = db.query(IGOTCourse).all()
    quizzes = db.query(Quiz).order_by(Quiz.created_at.desc()).all()
    competencies = db.query(Competency).all()

    return {
        "engine": f"{engine.url.drivername.upper()} ({engine.url.host}:{engine.url.port}/{engine.url.database})",
        "counts": {
            "users": len(users),
            "documents": len(documents),
            "attempts": len(attempts),
            "quizzes": len(quizzes),
            "courses": len(courses),
            "competencies": len(competencies),
            "chunks": db.query(DocumentChunk).count(),
            "questions": db.query(QuizQuestion).count()
        },
        "users": [
            {
                "id": u.id,
                "name": u.full_name,
                "email": u.email,
                "employee_id": u.employee_id,
                "role": u.role,
                "readiness": f"{u.readiness_score:.1f}%",
                "certified": u.certified_status,
                "created_at": u.created_at.strftime("%Y-%m-%d %H:%M:%S") if u.created_at else "N/A"
            }
            for u in users
        ],
        "documents": [
            {
                "id": d.id,
                "code": d.code or "N/A",
                "title": d.title,
                "category": d.category,
                "pages": d.total_pages,
                "chunks": len(d.chunks),
                "created_at": d.created_at.strftime("%Y-%m-%d %H:%M") if d.created_at else "N/A"
            }
            for d in documents
        ],
        "attempts": [
            {
                "id": a.id,
                "officer": a.user.full_name if a.user else "Unknown",
                "email": a.user.email if a.user else "N/A",
                "score": f"{a.score_percentage:.1f}%",
                "score_num": a.score_percentage,
                "correct": f"{a.correct_count}/{a.total_questions}",
                "can_certify": a.can_generate_certificate,
                "passed": a.passed,
                "skill_delta": f"+{a.skill_delta_pct:.1f}%" if a.skill_delta_pct else "0%",
                "completed_at": a.completed_at.strftime("%Y-%m-%d %H:%M:%S") if a.completed_at else "N/A"
            }
            for a in attempts
        ],
        "quizzes": [
            {
                "id": q.id,
                "title": q.title,
                "question_count": q.question_count,
                "difficulty": q.difficulty,
                "created_at": q.created_at.strftime("%Y-%m-%d %H:%M") if q.created_at else "N/A"
            }
            for q in quizzes
        ]
    }

@router.get("/db", response_class=HTMLResponse)
@router.get("/database", response_class=HTMLResponse)
def serve_db_explorer():
    html_content = """
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>PRAGATI AI - Live Database Explorer</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #090d16;
      --card: #0f172a;
      --border: #1e293b;
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #2563eb;
      --accent-light: #38bdf8;
      --green: #10b981;
      --amber: #f59e0b;
      --red: #ef4444;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'Plus Jakarta Sans', sans-serif;
      min-height: 100vh;
      padding: 24px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 24px;
      flex-wrap: wrap;
      gap: 16px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .emblem {
      background: linear-gradient(135deg, #1e3a8a, #0284c7);
      width: 44px;
      height: 44px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 20px;
      color: #fff;
    }
    .title h1 { font-size: 20px; font-weight: 700; color: #fff; letter-spacing: -0.5px; }
    .title p { font-size: 13px; color: var(--muted); }
    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 9999px;
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(16, 185, 129, 0.3);
      color: #34d399;
      font-size: 12px;
      font-weight: 600;
      font-family: 'JetBrains Mono', monospace;
    }
    .pulse {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10b981;
      box-shadow: 0 0 10px #10b981;
      animation: pulse 1.5s infinite;
    }
    @keyframes pulse {
      0% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(1.3); }
      100% { opacity: 1; transform: scale(1); }
    }
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }
    .metric-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 18px;
    }
    .metric-title { font-size: 12px; color: var(--muted); text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px; margin-bottom: 6px; }
    .metric-value { font-size: 28px; font-weight: 800; color: #fff; font-family: 'JetBrains Mono', monospace; }
    .tabs-bar {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 8px;
      overflow-x: auto;
    }
    .tab-btn {
      background: transparent;
      border: none;
      color: var(--muted);
      padding: 8px 16px;
      font-size: 13px;
      font-weight: 600;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .tab-btn:hover { color: #fff; background: rgba(255,255,255,0.05); }
    .tab-btn.active { color: #fff; background: var(--accent); }
    .controls-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      gap: 12px;
      flex-wrap: wrap;
    }
    .search-box {
      background: var(--card);
      border: 1px solid var(--border);
      color: #fff;
      padding: 8px 14px;
      border-radius: 8px;
      font-size: 13px;
      width: 280px;
    }
    .search-box:focus { outline: none; border-color: var(--accent-light); }
    .actions { display: flex; gap: 10px; align-items: center; }
    .btn {
      background: rgba(255,255,255,0.05);
      border: 1px solid var(--border);
      color: #fff;
      padding: 8px 14px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn:hover { background: rgba(255,255,255,0.1); border-color: #475569; }
    .table-container {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow-x: auto;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 13px;
    }
    th {
      background: #1e293b;
      color: #94a3b8;
      font-weight: 600;
      padding: 12px 16px;
      border-bottom: 1px solid var(--border);
      text-transform: uppercase;
      font-size: 11px;
      letter-spacing: 0.5px;
    }
    td {
      padding: 12px 16px;
      border-bottom: 1px solid #1e293b;
      color: #cbd5e1;
    }
    tr:hover td { background: rgba(255,255,255,0.02); }
    .badge {
      display: inline-block;
      padding: 3px 8px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 700;
      font-family: 'JetBrains Mono', monospace;
    }
    .badge-pass { background: rgba(16, 185, 129, 0.2); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.4); }
    .badge-lock { background: rgba(245, 158, 11, 0.2); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.4); }
    .mono { font-family: 'JetBrains Mono', monospace; }
  </style>
</head>
<body>

  <div class="header">
    <div class="brand">
      <div class="emblem">P</div>
      <div class="title">
        <h1>PRAGATI AI - Live Database Explorer</h1>
        <p>PostgreSQL 18 Real-Time Operational View | MoSPI SIH26101</p>
      </div>
    </div>
    <div class="actions">
      <div class="status-pill">
        <div class="pulse"></div>
        <span id="engineText">POSTGRESQL CONNECTED</span>
      </div>
      <a href="http://localhost:5173" target="_blank" class="btn">Launch Web Portal &rarr;</a>
      <a href="/docs" target="_blank" class="btn">Swagger Docs</a>
    </div>
  </div>

  <div class="metrics-grid">
    <div class="metric-card">
      <div class="metric-title">Officers & Users</div>
      <div class="metric-value" id="countUsers">--</div>
    </div>
    <div class="metric-card">
      <div class="metric-title">Survey Manuals</div>
      <div class="metric-value" id="countDocs">--</div>
    </div>
    <div class="metric-card">
      <div class="metric-title">Extracted Chunks</div>
      <div class="metric-value" id="countChunks">--</div>
    </div>
    <div class="metric-card">
      <div class="metric-title">Synthesized Quizzes</div>
      <div class="metric-value" id="countQuizzes">--</div>
    </div>
    <div class="metric-card">
      <div class="metric-title">Assessment Attempts</div>
      <div class="metric-value" id="countAttempts">--</div>
    </div>
  </div>

  <div class="controls-row">
    <div class="tabs-bar">
      <button class="tab-btn active" onclick="switchTab('users')">Officers (users)</button>
      <button class="tab-btn" onclick="switchTab('attempts')">Attempts & Pass (quiz_attempts)</button>
      <button class="tab-btn" onclick="switchTab('documents')">Survey Manuals (documents)</button>
      <button class="tab-btn" onclick="switchTab('quizzes')">Generated Quizzes (quizzes)</button>
      <button class="tab-btn" onclick="switchTab('schema')" style="background:rgba(99,102,241,0.2);color:#a5b4fc;border:1px solid rgba(99,102,241,0.4);">🔗 Schema & Relationships (ERD)</button>
    </div>
    <div class="actions">
      <input type="text" id="searchInput" class="search-box" placeholder="Filter rows..." oninput="renderCurrentTable()">
      <button class="btn" onclick="fetchData()">&#x21bb; Refresh Now</button>
      <span style="font-size: 12px; color: var(--muted);">Auto-refreshing every 3s</span>
    </div>
  </div>

  <div class="table-container">
    <table id="dataTable">
      <thead id="tableHead"></thead>
      <tbody id="tableBody"></tbody>
    </table>
  </div>

  <script>
    let activeTab = 'users';
    let dbData = null;

    async function fetchData() {
      try {
        const res = await fetch('/api/db/data');
        dbData = await res.json();
        
        document.getElementById('engineText').innerText = dbData.engine;
        document.getElementById('countUsers').innerText = dbData.counts.users;
        document.getElementById('countDocs').innerText = dbData.counts.documents;
        document.getElementById('countChunks').innerText = dbData.counts.chunks;
        document.getElementById('countQuizzes').innerText = dbData.counts.quizzes;
        document.getElementById('countAttempts').innerText = dbData.counts.attempts;

        renderCurrentTable();
      } catch (err) {
        console.error("Failed to load DB data", err);
      }
    }

    function switchTab(tab) {
      activeTab = tab;
      document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText.toLowerCase().includes(tab));
      });
      renderCurrentTable();
    }

    function renderCurrentTable() {
      if (!dbData) return;
      const search = document.getElementById('searchInput').value.toLowerCase();
      const head = document.getElementById('tableHead');
      const body = document.getElementById('tableBody');

      if (activeTab === 'users') {
        head.innerHTML = `<tr>
          <th>Full Name</th><th>Email</th><th>Employee ID</th><th>Cadre / Role</th><th>Readiness</th><th>Certified</th><th>Created At</th>
        </tr>`;
        const filtered = dbData.users.filter(u => 
          u.name.toLowerCase().includes(search) || u.email.toLowerCase().includes(search) || u.employee_id.toLowerCase().includes(search)
        );
        body.innerHTML = filtered.map(u => `<tr>
          <td><strong>${u.name}</strong></td>
          <td class="mono">${u.email}</td>
          <td class="mono">${u.employee_id}</td>
          <td><span class="badge" style="background:#1e3a8a;color:#93c5fd">${u.role}</span></td>
          <td class="mono">${u.readiness}</td>
          <td>${u.certified ? '<span class="badge badge-pass">YES</span>' : '<span class="badge badge-lock">NO</span>'}</td>
          <td class="mono">${u.created_at}</td>
        </tr>`).join('');
      } else if (activeTab === 'attempts') {
        head.innerHTML = `<tr>
          <th>Officer Name</th><th>Score %</th><th>Correct</th><th>Certificate Gating (&ge;35%)</th><th>Skill Delta</th><th>Completed At</th>
        </tr>`;
        const filtered = dbData.attempts.filter(a => 
          a.officer.toLowerCase().includes(search) || a.email.toLowerCase().includes(search)
        );
        body.innerHTML = filtered.map(a => `<tr>
          <td><strong>${a.officer}</strong><div style="font-size:11px;color:var(--muted)">${a.email}</div></td>
          <td class="mono" style="font-size:15px;font-weight:700">${a.score}</td>
          <td class="mono">${a.correct}</td>
          <td>${a.can_certify 
            ? '<span class="badge badge-pass">ELIGIBLE (&ge;35%)</span>' 
            : '<span class="badge badge-lock">LOCKED (&lt;35%)</span>'}</td>
          <td class="mono" style="color:#34d399">${a.skill_delta}</td>
          <td class="mono">${a.completed_at}</td>
        </tr>`).join('');
      } else if (activeTab === 'documents') {
        head.innerHTML = `<tr>
          <th>Manual Code</th><th>Survey Manual Title</th><th>Category</th><th>Pages</th><th>Chunks Extracted</th><th>Uploaded At</th>
        </tr>`;
        const filtered = dbData.documents.filter(d => 
          d.title.toLowerCase().includes(search) || d.code.toLowerCase().includes(search)
        );
        body.innerHTML = filtered.map(d => `<tr>
          <td class="mono"><strong>${d.code}</strong></td>
          <td>${d.title}</td>
          <td><span class="badge" style="background:#334155;color:#e2e8f0">${d.category}</span></td>
          <td class="mono">${d.pages} pgs</td>
          <td class="mono"><span class="badge badge-pass">${d.chunks} chunks</span></td>
          <td class="mono">${d.created_at}</td>
        </tr>`).join('');
      } else if (activeTab === 'quizzes') {
        head.innerHTML = `<tr>
          <th>Assessment Title</th><th>Questions</th><th>Difficulty</th><th>Created At</th>
        </tr>`;
        const filtered = dbData.quizzes.filter(q => 
          q.title.toLowerCase().includes(search)
        );
        body.innerHTML = filtered.map(q => `<tr>
          <td><strong>${q.title}</strong></td>
          <td class="mono">${q.question_count} MCQs</td>
          <td><span class="badge" style="background:#1e3a8a;color:#93c5fd">${q.difficulty}</span></td>
          <td class="mono">${q.created_at}</td>
        </tr>`).join('');
      } else if (activeTab === 'schema') {
        head.innerHTML = `<tr>
          <th>Relationship / Connection</th><th>Parent Entity</th><th>Foreign Key</th><th>Child Entity</th><th>Cardinality</th><th>MoSPI Business Purpose</th>
        </tr>`;
        body.innerHTML = `
        <tr style="background:rgba(99,102,241,0.05)">
          <td><strong style="color:#818cf8">1. Officer Competency Mapping</strong></td>
          <td class="mono"><strong>users</strong> (id)</td>
          <td class="mono" style="color:#fbbf24">user_id, competency_id</td>
          <td class="mono"><strong>officer_competencies</strong></td>
          <td><span class="badge" style="background:#1e3a8a;color:#93c5fd">1 : N (One-to-Many)</span></td>
          <td>Maps each officer to their assessed score in Statistical, Technical, or Governance topics.</td>
        </tr>
        <tr>
          <td><strong style="color:#818cf8">2. FRAC Framework Hierarchy</strong></td>
          <td class="mono"><strong>competency_domains</strong> (id)</td>
          <td class="mono" style="color:#fbbf24">domain_id</td>
          <td class="mono"><strong>competencies</strong></td>
          <td><span class="badge" style="background:#1e3a8a;color:#93c5fd">1 : N (One-to-Many)</span></td>
          <td>Categorizes granular survey competencies into the 4 national Karmayogi pillars.</td>
        </tr>
        <tr style="background:rgba(99,102,241,0.05)">
          <td><strong style="color:#818cf8">3. Cadre Benchmarking</strong></td>
          <td class="mono"><strong>competencies</strong> (id)</td>
          <td class="mono" style="color:#fbbf24">competency_id</td>
          <td class="mono"><strong>role_benchmarks</strong></td>
          <td><span class="badge" style="background:#1e3a8a;color:#93c5fd">1 : N (One-to-Many)</span></td>
          <td>Defines minimum readiness levels for Field Investigator vs Supervisor roles.</td>
        </tr>
        <tr>
          <td><strong style="color:#818cf8">4. Semantic Clause Ingestion</strong></td>
          <td class="mono"><strong>documents</strong> (id)</td>
          <td class="mono" style="color:#fbbf24">document_id</td>
          <td class="mono"><strong>document_chunks</strong></td>
          <td><span class="badge" style="background:#1e3a8a;color:#93c5fd">1 : N (Cascade Delete)</span></td>
          <td>Chunks large 200+ page survey manuals into chapter & clause snippets for RAG.</td>
        </tr>
        <tr style="background:rgba(99,102,241,0.05)">
          <td><strong style="color:#818cf8">5. Grounded Quiz Generation</strong></td>
          <td class="mono"><strong>documents</strong> (id)</td>
          <td class="mono" style="color:#fbbf24">document_id</td>
          <td class="mono"><strong>quizzes</strong></td>
          <td><span class="badge" style="background:#1e3a8a;color:#93c5fd">1 : N (One-to-Many)</span></td>
          <td>Links synthesized assessments directly to the originating MoSPI manual.</td>
        </tr>
        <tr>
          <td><strong style="color:#818cf8">6. Assessment Question Bank</strong></td>
          <td class="mono"><strong>quizzes</strong> (id)</td>
          <td class="mono" style="color:#fbbf24">quiz_id</td>
          <td class="mono"><strong>quiz_questions</strong></td>
          <td><span class="badge" style="background:#1e3a8a;color:#93c5fd">1 : N (Cascade Delete)</span></td>
          <td>Stores MCQs, options, correct answers, and verbatim clause citations.</td>
        </tr>
        <tr style="background:rgba(99,102,241,0.05)">
          <td><strong style="color:#818cf8">7. Test Submissions & 35% Gating</strong></td>
          <td class="mono"><strong>users</strong> (id) & <strong>quizzes</strong> (id)</td>
          <td class="mono" style="color:#fbbf24">user_id, quiz_id</td>
          <td class="mono"><strong>quiz_attempts</strong></td>
          <td><span class="badge" style="background:#047857;color:#6ee7b7">N : M (Attempt Audit)</span></td>
          <td>Records evaluation scores, skill delta, and strictly gates the FRAC 35% certificate flag.</td>
        </tr>
        <tr>
          <td><strong style="color:#818cf8">8. iGOT Remediation Mapping</strong></td>
          <td class="mono"><strong>competencies</strong> (name)</td>
          <td class="mono" style="color:#fbbf24">competency_addressed</td>
          <td class="mono"><strong>igot_courses</strong></td>
          <td><span class="badge" style="background:#b45309;color:#fde68a">Logical Gap Map</span></td>
          <td>Recommends accredited Karmayogi courses to bridge specific detected skill gaps.</td>
        </tr>
        `;
      }
    }

    fetchData();
    setInterval(fetchData, 3000);
  </script>
</body>
</html>
    """
    return HTMLResponse(content=html_content)
