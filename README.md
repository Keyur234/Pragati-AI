# 🏛️ PRAGATI AI — National Skill Intelligence & Grounded Assessment Platform

**Ministry of Statistics and Programme Implementation (MoSPI) • Mission Karmayogi (DoPT)**  
*Smart India Hackathon 2026 — Problem Statement ID: SIH26101*  
*Repository:* [https://github.com/Keyur234/Pragati-AI](https://github.com/Keyur234/Pragati-AI)

[![FastAPI](https://img.shields.io/badge/Backend-FastAPI%200.110-009688.svg?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/Frontend-React%2019%20%2B%20Vite-61DAFB.svg?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript%205.8-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL%2018%20%2F%20SQLite-336791.svg?logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Groq](https://img.shields.io/badge/LLM-Groq%20Cloud%20(Qwen--27B%20%2F%20LLaMA--3.3)-F55036.svg)](https://groq.com)
[![License](https://img.shields.io/badge/License-Government%20SIH2026-blue.svg)](#)

---

## 📌 Executive Summary

**PRAGATI AI** is an accredited Gov-Tech competency intelligence and diagnostic evaluation platform engineered to upskill, certify, and evaluate Field Investigators, Supervisors, and Statistical Officers across MoSPI divisions (NSSO, CSO, FOD).

Aligned with the **Mission Karmayogi (DoPT)** National Programme for Civil Services Capacity Building and the **Framework for Roles, Activities, and Competencies (FRAC)**, Pragati AI replaces static evaluations with real-time, document-grounded diagnostic assessments directly synthesized from official MoSPI survey manuals (NSS 78th Round, PLFS, ASHE, and CPI).

---

## 🌟 Core Innovations & Key Features

1. **📄 Grounded Document Ingestion & PyMuPDF OCR:**
   - Ingests official PDF gazettes, manuals, and methodology circulars.
   - Automatically segments text by chapter, section, and clause hierarchy.
2. **⚡ Ultra-Fast Grounded MCQ Synthesis:**
   - Synthesizes 4-option MCQs in < 1 second using **Groq Cloud LLM** (Qwen-27B / LLaMA-3.3-70B).
   - Every question strictly embeds verbatim manual clause citations for 100% auditability and zero hallucination.
3. **📊 4-Domain Competency Radar (FRAC Framework):**
   - **Statistical Methodology** (Sampling frames, FSU replacement, CPI weighting formulas, PLFS UPS/CWS).
   - **Technical Operations** (CAPI tablet workflows, offline sync, 15m GPS geo-fencing).
   - **Digital Governance** (Collection of Statistics Act 2008, DPDP Act 2023 compliance).
   - **Behavioural Competency** (Field respondent de-escalation, ethical non-leading questioning).
4. **🔒 Strict 35% Certificate Gating:**
   - Enforces a non-negotiable ≥ 35% score threshold to unlock official MoSPI digital certificates.
   - Includes cryptographic authentication tokens and downloadable high-resolution landscape certificates.
5. **🎓 iGOT Karmayogi Course Recommender:**
   - Automatically maps detected skill deficits to accredited NSSTA and Karmayogi Bharat training courses.
6. **🏢 Supervisor Control Tower & Heatmaps:**
   - Real-time division KPI analytics, at-risk investigator rosters, topic bottleneck heatmaps, and 72-hour mandatory assessment circular dispatches.

---

## 🏗️ Architecture Topology

```mermaid
graph TB
    subgraph Client ["Client Presentation Layer (React 19 + TypeScript + Vite)"]
        UI_Home["/ - Landing Portal"]
        UI_Auth["/auth - Dual Sign In & Cadre Sign Up"]
        UI_Dash["/dashboard - 4-Domain Competency Radar"]
        UI_Studio["/studio - Survey Manual Ingestion"]
        UI_Pdf["/pdf-generator - Custom Notes & PDF Lab"]
        UI_Quiz["/quiz/:id - Interactive Assessment Arena"]
        UI_Results["/results/:id - 35% Certificate & Diagnostic"]
        UI_Admin["/admin - Supervisor Control Tower"]
    end

    subgraph Gateway ["API Gateway (FastAPI :8000)"]
        API_Auth["/api/auth - Cadre Profiling & Login"]
        API_Ingest["/api/ingest - PyMuPDF Extraction & OCR"]
        API_Quiz["/api/quiz - Groq Synthesis & Certificate Gen"]
        API_Recs["/api/recommendations - iGOT Remediation Engine"]
        API_Super["/api/supervisor - Division Heatmap & Dispatch"]
        API_DB["/api/db/data - Live Operational Telemetry"]
    end

    subgraph Engine ["AI Inference & Intelligence"]
        Groq["Groq Cloud LLM (Qwen-27B / LLaMA-3.3-70B)"]
        PyMuPDF["PyMuPDF Clause & Table Segmentation Engine"]
    end

    subgraph Persistence ["Persistence Layer"]
        DB[("PostgreSQL 18 (Local) / SQLite Embedded Fallback")]
    end

    Client -->|HTTP / REST JSON| Gateway
    Gateway --> Engine
    Gateway --> Persistence
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** v18+ & **npm**
- **Python** 3.10+
- *(Optional)* **PostgreSQL** 16+ (The backend automatically falls back to SQLite `pragati_ai.db` with zero configuration!)

---

### 2. Backend Setup & Startup

1. Open a terminal and navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # Linux / macOS:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   *(Add your `GROQ_API_KEY` from [console.groq.com](https://console.groq.com) into `.env`)*
5. Launch the FastAPI server:
   ```bash
   python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
   ```
   - **Interactive OpenAPI / Swagger Docs:** `http://127.0.0.1:8000/docs`
   - **Live Operational DB Explorer:** `http://127.0.0.1:8000/db`

---

### 3. Frontend Setup & Startup

1. Open a second terminal at the project root:
   ```bash
   npm install
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

---

## 📡 REST API Specifications

The Pragati AI API exposes 18 high-throughput REST endpoints:

| Category | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **Authentication** | `POST` | `/api/auth/login` | Authenticates officer and returns Bearer token + profile |
| **Authentication** | `POST` | `/api/auth/register` | Registers new officer with cadre, zone, and employee ID |
| **Competency** | `GET` | `/api/auth/radar` | Returns 4-domain competency scores, benchmarks, and deficits |
| **Document Ingestion** | `POST` | `/api/ingest/upload` | Ingests PDF manual, extracts clauses via PyMuPDF |
| **Quiz Synthesis** | `POST` | `/api/quiz/generate` | Synthesizes grounded MCQs from ingested manuals |
| **Quiz Synthesis** | `POST` | `/api/quiz/generate-from-pdf` | Generates grounded questions from any custom uploaded PDF |
| **Quiz Synthesis** | `POST` | `/api/quiz/generate-from-text` | Synthesizes MCQs from pasted subject notes or circulars |
| **Grading & Certificate** | `POST` | `/api/quiz/submit` | Evaluates submission, enforces strict ≥ 35% pass rule |
| **Certificate** | `GET` | `/api/quiz/certificate/download` | Generates official PDF certificate with MoSPI emblem |
| **iGOT Remediation** | `GET` | `/api/recommendations/igot` | Returns TPAC-accredited courses matching officer skill gaps |
| **Supervisor** | `GET` | `/api/supervisor/readiness` | Aggregates division KPIs, roster, and gap heatmaps |
| **Supervisor** | `POST` | `/api/supervisor/dispatch` | Pushes mandatory 72-hour assessment circular to cadre |
| **System** | `GET` | `/api/llm/status` | Real-time health and latency monitor for Groq LLM |
| **Telemetry** | `GET` | `/api/db/data` | Real-time operational database counters and audit logs |

---

## 📂 Project Structure

```text
Pragati AI/
├── backend/
│   ├── routers/
│   │   ├── auth.py              # Authentication, Cadre Registration & Radar
│   │   ├── db_viewer.py         # Live DB Explorer & Real-Time Telemetry
│   │   ├── ingest.py            # PyMuPDF Document Extraction & OCR
│   │   ├── quiz.py              # Groq Grounded MCQs & 35% Certificate Engine
│   │   ├── recommendations.py   # iGOT Karmayogi & NSSTA Pathway Engine
│   │   └── supervisor.py        # Control Tower, Heatmaps & Circular Dispatch
│   ├── config.py                # Environment configurations
│   ├── database.py              # PostgreSQL & SQLite fallback engine
│   ├── groq_service.py          # Groq Cloud LLM client (Qwen-27B / LLaMA-3.3)
│   ├── main.py                  # FastAPI Application entrypoint
│   ├── models.py                # SQLAlchemy 2.0 relational schema
│   ├── schemas.py               # Pydantic v2 validation models
│   ├── seed_data.py             # Official MoSPI reference dataset seeder
│   └── requirements.txt         # Python dependencies
├── src/
│   ├── components/              # UI components (Navbar, Footer, Modals)
│   ├── context/                 # AuthContext & QuizContext state
│   ├── pages/                   # 8 Core application views
│   ├── services/                # Backend API client & mock services
│   ├── App.tsx                  # Client routing and layout setup
│   └── main.tsx                 # React DOM mount point
├── docs_screenshots/            # Audit screenshots and UI proofs
├── presentation_screenshots/    # Presentation deck visuals
├── public/                      # Static assets, MoSPI logos, sample certificates
├── Dockerfile                   # Multi-stage production container
├── docker-compose.yml           # All-in-one local stack orchestration
├── render.yaml                  # Free cloud deployment configuration
├── vercel.json                  # Single-Page Application routing config
└── README.md                    # Project documentation
```

---

## 🚢 Production Deployment

PRAGATI AI includes turnkey deployment configurations:
- **Frontend (Vercel):** Pre-configured via `vercel.json` for global CDN hosting.
- **Backend (Render / Railway):** Pre-configured via `render.yaml` for automatic containerized deployment.
- **Docker Compose:** Run the entire system locally with one command:
  ```bash
  docker-compose up --build
  ```

---

## 👥 Contributors & Acknowledgements

- **Developed for:** Smart India Hackathon (SIH 2026)
- **Problem Statement:** SIH26101 — Ministry of Statistics and Programme Implementation (**MoSPI**)
- **Competency Framework:** Mission Karmayogi (DoPT) & FRAC Architecture
- **Inference Engine:** Powered by Groq Cloud High-Speed Inference
