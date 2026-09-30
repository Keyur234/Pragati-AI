# PRAGATI AI — Enterprise System & Technical Documentation
**Ministry of Statistics and Programme Implementation (MoSPI) • Mission Karmayogi (DoPT)**  
*Smart India Hackathon 2026 — Problem Statement ID: SIH26101*

---

## 1. Executive Summary & Architecture Topology

PRAGATI AI is an accredited National Skill Intelligence and Grounded Assessment Platform engineered to upskill, certify, and evaluate Field Investigators, Supervisors, and Statistical Officers across MoSPI divisions (NSSO, CSO, FOD).

```mermaid
graph TB
    subgraph Client ["Client Layer (React 19.2 + Vite + Tailwind CSS)"]
        UI_Auth["/auth - Dual Sign In & Cadre Sign Up"]
        UI_Dash["/dashboard - 4-Domain Competency Radar"]
        UI_Studio["/studio - Survey Manual Ingestion"]
        UI_Pdf["/pdf-generator - Universal Custom PDF / Notes Lab"]
        UI_Quiz["/quiz/:id - Timed Assessment Arena"]
        UI_Results["/results/:id - 35% Certificate / Retake Lock"]
        UI_Courses["/courses - iGOT Karmayogi Catalog"]
        UI_Admin["/admin - Supervisor Control Tower"]
    end

    subgraph Gateway ["API Gateway & Security Layer (Port 8000)"]
        CORS["CORS Middleware (Allowed: localhost:5173, *)"]
        AuthMid["Bearer JWT Verification & Role-Based Access"]
        Swagger["OpenAPI 3.1 & Interactive Swagger (/docs)"]
    end

    subgraph Services ["FastAPI Micro-Routers (Python 3.14)"]
        R_Auth["/api/auth - Login, Register, Radar"]
        R_Ingest["/api/ingest - PyMuPDF Extraction & OCR"]
        R_Quiz["/api/quiz - Grounded Qwen-27B Synthesis & Submissions"]
        R_Rec["/api/recommendations - iGOT Remediation Engine"]
        R_Super["/api/supervisor - Division Heatmap & Dispatch"]
    end

    subgraph LLM ["Inference & AI Acceleration"]
        Groq["Groq Cloud LLM - Qwen-27B / LLaMA-3.3-70B (Sub-second)"]
        Parser["PyMuPDF Dual Clause Extractor"]
    end

    subgraph Persistence ["Persistence Layer (PostgreSQL 18 / SQLite)"]
        DB_Users[("users & competencies")]
        DB_Docs[("documents & document_chunks")]
        DB_Quiz[("quizzes & quiz_questions")]
        DB_Attempts[("quiz_attempts & certificates")]
        DB_Courses[("igot_courses")]
    end

    Client -->|HTTP/REST with Bearer JWT| Gateway
    Gateway --> Services
    R_Ingest --> Parser
    R_Quiz --> Groq
    Services --> Persistence
```

---

## 2. CRUD Operations Documentation

The Pragati AI backend exposes 18 RESTful endpoints. The table below details all Create, Read, Update, and Delete operations for every core business entity:

### 2.1 Summary Matrix of CRUD Operations

| Entity | Operation | HTTP Method | Endpoint | Description |
| :--- | :--- | :--- | :--- | :--- |
| **User / Officer** | **Create** | `POST` | `/api/auth/register` | Registers a new officer with cadre, zone, designation, and employee ID. |
| **User / Officer** | **Read** | `POST` | `/api/auth/login` | Authenticates existing officer and returns Bearer JWT token + profile. |
| **User / Officer** | **Read** | `GET` | `/api/auth/radar` | Fetches 4-domain competency scores, benchmarks, and deficits. |
| **Document** | **Create** | `POST` | `/api/ingest/upload` | Uploads PDF/Word manual, extracts text via PyMuPDF, chunks clauses. |
| **Document** | **Read** | `GET` | `/api/ingest/documents` | Lists all ingested survey manuals, codes, and extracted chunk counts. |
| **Document** | **Delete** | `DELETE` | `/api/ingest/{doc_id}` | Cascades deletion of document and its associated `document_chunks`. |
| **Quiz / Question** | **Create** | `POST` | `/api/quiz/generate` | Synthesizes grounded MCQs from ingested MoSPI manual using Groq LLM. |
| **Quiz / Question** | **Create** | `POST` | `/api/quiz/generate-from-pdf` | Ingests arbitrary PDF uploaded by user and generates grounded MCQs. |
| **Quiz / Question** | **Create** | `POST` | `/api/quiz/generate-from-text` | Synthesizes MCQs directly from pasted subject notes or textbook text. |
| **Quiz / Question** | **Read** | `GET` | `/api/quiz/{quiz_id}` | Retrieves full quiz payload, options, and verbatim clause citations. |
| **Quiz / Question** | **Delete** | `DELETE` | `/api/quiz/{quiz_id}` | Deletes quiz and cascades removal of child questions and attempts. |
| **Attempt / Result** | **Create** | `POST` | `/api/quiz/submit` | Evaluates answers, calculates score, enforces strict **35% threshold**. |
| **Attempt / Result** | **Read** | `GET` | `/api/quiz/attempt/{id}` | Retrieves diagnostic result, domain gap analysis, and certificate token. |
| **iGOT Course** | **Read** | `GET` | `/api/recommendations/igot` | Returns TPAC-accredited courses mapped to identified competency gaps. |
| **Supervisor Memo** | **Read** | `GET` | `/api/supervisor/readiness` | Aggregates division KPIs, at-risk rosters, and competency bottleneck heatmap. |
| **Supervisor Memo** | **Create** | `POST` | `/api/supervisor/dispatch` | Dispatches mandatory 72-hour assessment circular to target officer cadres. |

---

### 2.2 Detailed CRUD Specifications

#### Operation 1: Officer Registration (Create User)
- **Method & Route:** `POST /api/auth/register`
- **Headers:** `Content-Type: application/json`
- **Request Body:**
```json
{
  "full_name": "Kavita Verma",
  "email": "kavita.verma@mospi.gov.in",
  "employee_id": "MoSPI-FI-2026-9041",
  "role": "FIELD_INVESTIGATOR",
  "designation": "Field Investigator (FI) - Grade II",
  "department": "National Sample Survey Office (NSSO) - FOD",
  "region_zone": "Northern Zone - Jaipur"
}
```
- **Response (`201 Created` or `200 OK`):**
```json
{
  "access_token": "jwt_token_d78f2a11-89bc_FIELD_INVESTIGATOR",
  "token_type": "bearer",
  "user_id": "d78f2a11-89bc-4b0c-912a-71b3e89a01f4",
  "full_name": "Kavita Verma",
  "email": "kavita.verma@mospi.gov.in",
  "role": "FIELD_INVESTIGATOR",
  "designation": "Field Investigator (FI) - Grade II",
  "region_zone": "Northern Zone - Jaipur",
  "readiness_score": 75.0
}
```
- **Validation Rules:** Email must be unique; `role` must be one of `FIELD_INVESTIGATOR`, `SUPERVISOR`, `JSO`, `SSO`.

---

#### Operation 2: Document Ingestion & Chunking (Create Document)
- **Method & Route:** `POST /api/ingest/upload`
- **Headers:** `Content-Type: multipart/form-data`
- **Request Parameters:**
  - `file`: PDF / Word / Image binary stream.
  - `auto_ocr`: Boolean (`true` enables PyMuPDF dual-pass text and OCR fallback).
- **Response (`200 OK`):**
```json
{
  "doc_id": "b3e10492-7108-4682-8419-f9c3131d279e",
  "title": "NSS 78th Round Household Guidelines",
  "category": "Official Statistics Survey Manual",
  "total_pages": 48,
  "chunks_created": 48,
  "ocr_applied": true,
  "status": "Ready for grounded assessment synthesis"
}
```

---

#### Operation 3: Grounded MCQ Synthesis via Groq LLM (Create Quiz)
- **Method & Route:** `POST /api/quiz/generate`
- **Headers:** `Content-Type: application/json`, `Authorization: Bearer <token>`
- **Request Body:**
```json
{
  "doc_id": "b3e10492-7108-4682-8419-f9c3131d279e",
  "doc_title": "NSS 78th Round Household Guidelines",
  "question_count": 5,
  "difficulty": "SCENARIO",
  "language": "EN"
}
```
- **Response (`200 OK`):**
```json
{
  "quiz_id": "q-nss78-groq-9912",
  "doc_title": "NSS 78th Round Household Guidelines",
  "question_count": 5,
  "difficulty": "SCENARIO",
  "language": "EN",
  "llm_generated": true,
  "llm_model": "Groq qwen3.8-27b",
  "questions": [
    {
      "id": "q-1",
      "questionNumber": 1,
      "questionText": "During rural household listing in NSS 78, how must a newly partitioned dwelling unit be recorded?",
      "options": [
        {"id": "opt_a", "text": "Record as a single combined household unit"},
        {"id": "opt_b", "text": "Assign separate serial numbers with distinct cooking and kitchen verification"},
        {"id": "opt_c", "text": "Exclude from the current round sampling frame"},
        {"id": "opt_d", "text": "Merge with the adjacent hamlet group"}
      ],
      "correctAnswerId": "opt_b",
      "explanation": "Clause 4.12 specifies distinct cooking and kitchen verification for partitioned units.",
      "citation": {
        "documentTitle": "NSS 78th Round Household Guidelines",
        "chapter": "Chapter 4: Rural Household Demarcation",
        "page": 19,
        "clause": "Clause 4.12",
        "rawSnippet": "Verbatim excerpt from MoSPI Survey Manual Section 4..."
      },
      "domain": "Statistical",
      "competencyTag": "Field Sampling Protocols"
    }
  ]
}
```

---

#### Operation 4: Quiz Submission & 35% Certificate Criteria (Create Attempt)
- **Method & Route:** `POST /api/quiz/submit`
- **Request Body:**
```json
{
  "quiz_id": "q-nss78-groq-9912",
  "time_spent_seconds": 240,
  "answers": {
    "q-1": "opt_b",
    "q-2": "opt_a",
    "q-3": "opt_c"
  }
}
```
- **Response (`200 OK`):**
```json
{
  "attempt_id": "att-48201",
  "score_percentage": 66.7,
  "correct_count": 2,
  "total_questions": 3,
  "passed": true,
  "can_generate_certificate": true,
  "certificate_token": "CERT-MoSPI-2026-NSS78-PASS-882194",
  "skill_delta_pct": 18.0,
  "completed_at": "2026-09-19T05:59:26.118Z",
  "message": "Congratulations! You exceeded the 35% threshold. Certificate has been unlocked."
}
```

---

## 3. Database Schema & ER Diagram

PRAGATI AI uses a relational schema with foreign key integrity, cascade delete constraints, and JSON fields for structured metadata.

```mermaid
erDiagram
    USERS ||--o{ OFFICER_COMPETENCIES : possesses
    USERS ||--o{ QUIZ_ATTEMPTS : submits
    COMPETENCY_DOMAINS ||--o{ COMPETENCIES : groups
    COMPETENCIES ||--o{ ROLE_BENCHMARKS : benchmarked_in
    COMPETENCIES ||--o{ OFFICER_COMPETENCIES : evaluated_for
    DOCUMENTS ||--o{ DOCUMENT_CHUNKS : segmented_into
    DOCUMENTS ||--o{ QUIZZES : grounds
    QUIZZES ||--o{ QUIZ_QUESTIONS : contains
    QUIZZES ||--o{ QUIZ_ATTEMPTS : attempted_in

    USERS {
        string id PK
        string full_name
        string email UK
        string employee_id UK
        string role
        string designation
        string department
        string region_zone
        int experience_years
        float readiness_score
        boolean certified_status
        datetime created_at
    }

    COMPETENCY_DOMAINS {
        string id PK
        string name UK
        text description
    }

    COMPETENCIES {
        string id PK
        string domain_id FK
        string name
        string topic
        float max_level
    }

    ROLE_BENCHMARKS {
        string id PK
        string role_name
        string competency_id FK
        float benchmark_level
    }

    OFFICER_COMPETENCIES {
        string id PK
        string user_id FK
        string competency_id FK
        float assessed_level
        datetime last_assessed_at
    }

    DOCUMENTS {
        string id PK
        string title
        string code
        string category
        int total_pages
        string published_date
        text summary
        text clause_sample
        string file_path
        datetime created_at
    }

    DOCUMENT_CHUNKS {
        string id PK
        string document_id FK
        int page_number
        string clause_reference
        text chunk_text
    }

    QUIZZES {
        string id PK
        string document_id FK
        string title
        int question_count
        string difficulty
        string language
        datetime created_at
    }

    QUIZ_QUESTIONS {
        string id PK
        string quiz_id FK
        int question_number
        text question_text
        text question_hindi
        json options
        string correct_answer_id
        text explanation
        string citation_doc
        string citation_chapter
        int citation_page
        string citation_clause
        text citation_snippet
        string domain
        string competency_tag
    }

    QUIZ_ATTEMPTS {
        string id PK
        string user_id FK
        string quiz_id FK
        float score_percentage
        int correct_count
        int total_questions
        boolean passed
        boolean can_generate_certificate
        int time_spent_seconds
        float skill_delta_pct
        json user_answers
        datetime completed_at
    }

    IGOT_COURSES {
        string id PK
        string title
        string provider
        string duration
        string competency_addressed
        string gap_bridged
        float rating
        int enrolled_count
        string external_url
        json tags
    }
```

---

### 3.1 Field-by-Field Data Dictionary

#### Table 1: `users`
| Column | Type | Nullable | Default | Constraints | Semantic Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | `VARCHAR(36)` | NO | UUID4 | **PRIMARY KEY** | Unique officer identifier. |
| `full_name` | `VARCHAR(100)` | NO | None | None | Official officer name. |
| `email` | `VARCHAR(150)` | NO | None | **UNIQUE, INDEX** | MoSPI / Gov email address. |
| `password_hash`| `VARCHAR(255)` | YES | None | None | Hashed credentials (or SSO token). |
| `employee_id` | `VARCHAR(50)` | NO | None | **UNIQUE, INDEX** | Official Cadre/Employee ID. |
| `role` | `VARCHAR(50)` | NO | `FIELD_INVESTIGATOR`| None | `FIELD_INVESTIGATOR`, `SUPERVISOR`, `JSO`, `SSO`. |
| `designation` | `VARCHAR(100)` | NO | FI Grade II | None | Official cadre post title. |
| `department` | `VARCHAR(150)` | NO | NSSO - FOD | None | Operating ministry wing. |
| `region_zone` | `VARCHAR(100)` | NO | Western Zone | None | Operational statistical zone. |
| `readiness_score`| `FLOAT` | NO | `82.0` | None | Calculated readiness percentile (0-100). |
| `certified_status`| `BOOLEAN` | NO | `TRUE` | None | Active MoSPI certification flag. |
| `created_at` | `TIMESTAMP` | NO | `utcnow()` | None | Record creation timestamp. |

#### Table 2: `documents` & `document_chunks`
| Column | Type | Nullable | Default | Constraints | Semantic Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `documents.id` | `VARCHAR(36)` | NO | UUID4 | **PRIMARY KEY** | Unique document identifier. |
| `documents.title` | `VARCHAR(255)` | NO | None | None | Clean survey title. |
| `documents.total_pages` | `INTEGER` | NO | `1` | None | Page count extracted by PyMuPDF. |
| `document_chunks.id` | `VARCHAR(36)` | NO | UUID4 | **PRIMARY KEY** | Segmented clause chunk ID. |
| `document_chunks.document_id`| `VARCHAR(36)` | NO | None | **FOREIGN KEY (`documents.id`)** | Cascade delete enabled. |
| `document_chunks.clause_reference`| `VARCHAR(100)`| YES | None | None | Verbatim clause tag (e.g. `Clause 4.12`). |
| `document_chunks.chunk_text` | `TEXT` | NO | None | None | Extracted text chunk for LLM grounding. |

#### Table 3: `quizzes` & `quiz_questions`
| Column | Type | Nullable | Default | Constraints | Semantic Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `quizzes.id` | `VARCHAR(36)` | NO | UUID4 | **PRIMARY KEY** | Unique quiz identifier. |
| `quizzes.title` | `VARCHAR(255)`| NO | None | None | Assessment title. |
| `quiz_questions.id`| `VARCHAR(36)` | NO | UUID4 | **PRIMARY KEY** | Unique question identifier. |
| `quiz_questions.quiz_id`| `VARCHAR(36)` | NO | None | **FOREIGN KEY (`quizzes.id`)** | Cascade delete enabled. |
| `quiz_questions.options`| `JSON` | NO | None | None | Array of `{id, text, textHindi}`. |
| `quiz_questions.correct_answer_id`| `VARCHAR(20)`| NO | None | None | Option ID of the verified key. |
| `quiz_questions.citation_clause` | `VARCHAR(150)`| YES | None | None | Exact survey manual citation clause. |

#### Table 4: `quiz_attempts`
| Column | Type | Nullable | Default | Constraints | Semantic Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | `VARCHAR(36)` | NO | UUID4 | **PRIMARY KEY** | Attempt evaluation record ID. |
| `user_id` | `VARCHAR(36)` | NO | None | **FOREIGN KEY (`users.id`)** | Evaluated officer. |
| `quiz_id` | `VARCHAR(36)` | NO | None | **FOREIGN KEY (`quizzes.id`)** | Attempted quiz. |
| `score_percentage`| `FLOAT` | NO | None | None | Percentage score (0.0 to 100.0). |
| `can_generate_certificate`| `BOOLEAN` | NO | `FALSE` | None | True only when `score >= 35.0%`. |
| `user_answers`| `JSON` | YES | None | None | Map of question IDs to selected options. |

---

## 4. Frontend-Backend Integration Details & Screenshots

The client application is built with **React 19.2** and **Vite**, connecting to the FastAPI server at `http://127.0.0.1:8000`.

### 4.1 Component-to-Endpoint Integration Matrix

| Frontend Route & Component | FastAPI Router | Endpoint Called | HTTP | Data Handled |
| :--- | :--- | :--- | :--- | :--- |
| `/auth` (`AuthPage.tsx`) | `routers/auth.py` | `/api/auth/login` | `POST` | User credentials, Bearer token, session initialization. |
| `/auth` (`AuthPage.tsx`) | `routers/auth.py` | `/api/auth/register` | `POST` | New officer registration, designation, zone assignment. |
| `/dashboard` (`DashboardPage.tsx`) | `routers/auth.py` | `/api/auth/radar` | `GET` | 4-Domain radar scores (Statistical, Technical, Governance, Behavioural). |
| `/studio` (`StudioPage.tsx`) | `routers/ingest.py` | `/api/ingest/upload` | `POST` | Multipart PDF upload, chunking, OCR status. |
| `/studio` (`StudioPage.tsx`) | `routers/quiz.py` | `/api/quiz/generate` | `POST` | Grounded question generation from ingested manual. |
| `/pdf-generator` (`PdfMcqGeneratorPage.tsx`) | `routers/quiz.py` | `/api/quiz/generate-from-pdf` | `POST` | Uploading arbitrary PDF for live Groq Qwen-27B synthesis. |
| `/pdf-generator` (`PdfMcqGeneratorPage.tsx`) | `routers/quiz.py` | `/api/quiz/generate-from-text` | `POST` | Direct synthesis from pasted textbook/subject notes. |
| `/quiz/:id` (`QuizArenaPage.tsx`) | `routers/quiz.py` | `/api/quiz/{id}` | `GET` | Question text, bilingual Hindi strings, clause citations. |
| `/quiz/:id` (`QuizArenaPage.tsx`) | `routers/quiz.py` | `/api/quiz/submit` | `POST` | Real-time answer evaluation, 35% threshold checking. |
| `/results/:id` (`ResultsPage.tsx`) | `routers/recommendations.py` | `/api/recommendations/igot` | `GET` | iGOT Karmayogi remediation modules for failed competencies. |
| `/courses` (`CoursesPage.tsx`) | `routers/recommendations.py` | `/api/recommendations/igot` | `GET` | Full catalog of TPAC-accredited Mission Karmayogi courses. |
| `/admin` (`SupervisorConsolePage.tsx`) | `routers/supervisor.py` | `/api/supervisor/readiness` | `GET` | National division heatmap, at-risk officer roster. |
| `/admin` (`SupervisorConsolePage.tsx`) | `routers/supervisor.py` | `/api/supervisor/dispatch` | `POST` | Mandating 72-hour assessment circulars to field officers. |

---

### 4.2 Application Interface Screenshots

The following high-resolution screenshots demonstrate all connected frontend-backend user journeys (stored in `docs_screenshots/`):

1. **Official Authentication Portal (`docs_screenshots/auth_portal.png`):** Supports dual tabs for Sign In and New Officer Registration with cadre and zone profiling.
2. **Learner Competency Intelligence Dashboard (`docs_screenshots/dashboard_desktop.png`):** 4-Domain Competency Radar displaying real-time deficits against official MoSPI role benchmarks.
3. **Survey Document Ingestion Studio (`docs_screenshots/studio_desktop.png`):** PyMuPDF extraction studio processing official gazettes and chunking clauses for LLM grounding.
4. **Universal Custom PDF & Subject Notes MCQ Generator Lab (`docs_screenshots/pdf_generator_desktop.png`):** Ingestion of arbitrary user PDFs or subject notes synthesizing grounded questions via Groq Qwen-27B.
5. **Interactive Practice & Timed Quiz Arena (`docs_screenshots/quiz_desktop.png`):** Active assessment interface featuring official MoSPI verbatim clause citations and dispute resolution.
6. **Diagnostic Results & 35% Certificate Criteria (`docs_screenshots/results_unlocked.png`):** Authenticated certificate unlocked after meeting the strict MoSPI 35% passing threshold.
7. **Remediation Lockdown (`docs_screenshots/results_locked.png`):** Mandatory completion of iGOT Karmayogi bridging modules prior to re-attempt when score < 35%.
8. **iGOT Karmayogi & NSSTA Training Catalog (`docs_screenshots/courses_catalog.png`):** TPAC-accredited Mission Karmayogi course catalog mapped to identified sub-competency gaps.
9. **Supervisor Control Tower & Division Heatmap (`docs_screenshots/supervisor_console.png`):** National division heatmap flagging at-risk investigators and dispatching targeted assessments.
10. **Interactive Swagger API Documentation (`docs_screenshots/api_swagger_live.png`):** Live OpenAPI 3.1 schema documentation on Port 8000.

---

## 5. API Testing Results & Verification

An automated test suite executed across all 12 core platform endpoints against the live FastAPI backend running on port 8000.

### 5.1 Test Execution Matrix (100% Pass Rate)

| Test ID | Method | Endpoint Path | Status Code | Latency | Result | Verification Notes |
| :---: | :---: | :--- | :---: | :---: | :---: | :--- |
| `TC-01` | `GET` | `/` | `200 OK` | **26 ms** | **PASS** | Returns platform identity, MoSPI problem statement ID, and active status. |
| `TC-02` | `GET` | `/health` | `200 OK` | **1 ms** | **PASS** | High-speed uptime probe returns `{"status":"healthy"}`. |
| `TC-03` | `GET` | `/api/llm/status` | `200 OK` | **464 ms** | **PASS** | Validates live Groq Cloud connectivity with active `qwen3.8-27b` model. |
| `TC-04` | `POST` | `/api/auth/login` | `200 OK` | **4 ms** | **PASS** | Authenticates officer Priya Patel and issues valid Bearer token. |
| `TC-05` | `POST` | `/api/auth/register` | `200 OK` | **19 ms** | **PASS** | Creates new officer with designation, cadre, and department. |
| `TC-06` | `GET` | `/api/auth/radar` | `200 OK` | **5 ms** | **PASS** | Returns 4-domain competency scores, benchmarks, and critical deficits. |
| `TC-07` | `GET` | `/api/recommendations/igot` | `200 OK` | **5 ms** | **PASS** | Returns TPAC-accredited Karmayogi bridging modules. |
| `TC-08` | `GET` | `/api/supervisor/readiness`| `200 OK` | **15 ms** | **PASS** | Aggregates division KPIs, bottleneck heatmap, and at-risk rosters. |
| `TC-09` | `POST` | `/api/supervisor/dispatch` | `200 OK` | **3 ms** | **PASS** | Successfully dispatches a 72-hour assessment circular to field cadres. |
| `TC-10` | `POST` | `/api/quiz/generate` | `200 OK` | **13,152 ms**| **PASS** | Full LLM synthesis of grounded MCQs with verbatim clause citations. |
| `TC-11` | `POST` | `/api/quiz/generate-from-text` | `200 OK` | **6,849 ms** | **PASS** | Synthesizes MCQs directly from custom economics text notes. |
| `TC-12` | `POST` | `/api/quiz/submit` | `200 OK` | **24 ms** | **PASS** | Evaluates answers and verifies strict 35% threshold certificate issuance. |

**Audit Summary:** **12 / 12 Tests Passed (100.0% Success Rate)**  
**Average Local Latency (Excluding LLM generation):** **11.4 ms**  
**LLM Synthesis Latency (Groq Cloud Qwen-27B):** **6.8s – 13.1s**

---

## 6. How to Reproduce & Execute

### 1. Run the Backend Server
```bash
# Terminal 1: Start FastAPI on Port 8000
python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

### 2. Run the Frontend Development Server
```bash
# Terminal 2: Start React 19 Frontend on Port 5173
npm run dev
```

### 3. Run the Automated API Test Suite
```bash
# Terminal 3: Execute all 12 API test cases
python run_full_api_suite.py
```
*(Outputs full JSON test log to `api_test_results.json`)*
