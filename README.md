# YOGYATA — Intelligent Recruitment & Onboarding Platform

> **Stage 1: Project Foundation & Development Setup**

YOGYATA is an end-to-end, human-in-the-loop recruitment, practical engineering
assessment, and employee onboarding platform. It pairs structured application
workflows and explainable AI insights with practical engineering evidence while
keeping every consequential hiring decision human-led.

For the full product and technical blueprint, see
[Yogyata Complete Workflow and Technical Specification](./Yogyata_Complete_Workflow_and_Technical_Specification%20(1).docx).

---

## 1. Project Objectives

- Centralize job postings, applications, and candidate tracking.
- Assist recruiters with explainable, evidence-based resume intelligence
  (planned for later stages).
- Support practical engineering assessments and reviewer evaluations.
- Connect selected candidates to offer management and employee onboarding.
- Maintain a secure, reproducible, environment-driven architecture with strict
  separation between frontend, backend, database, and future AI services.

## 2. Major System Modules

| Module | Directory | Stage 1 Status |
|---|---|---|
| Frontend Web App | [`frontend/`](./frontend) | React + TypeScript + Vite + Tailwind CSS app with existing UI prototype, placeholder routes (`/applicant/dashboard`, `/admin/dashboard`), and backend API status indicator |
| Backend API | [`backend/`](./backend) | FastAPI app with env settings, CORS, structured JSON logging, centralized error handling, SQLAlchemy 2.x, Alembic, `/api/v1/health`, and `/api/v1/system/info` |
| Database | [`database/`](./database) | PostgreSQL 16 via Docker Compose with persistent volume, health check, and Alembic migration infrastructure |
| AI Services | [`ai_services/resume_intelligence/`](./ai_services/resume_intelligence) | Architecture documentation and boundary only (no ML models in Stage 1) |
| Documentation | [`docs/`](./docs) | Links to specification and module docs |

## 3. Technology Stack

- **Frontend:** React 19, TypeScript (strict mode), Vite 8, Tailwind CSS v4, React Router v7, Fetch API (`src/services/api.ts`)
- **Backend:** Python 3.11+, FastAPI, Pydantic v2 (`pydantic-settings`), SQLAlchemy 2.x, Alembic, `psycopg` v3
- **Database:** PostgreSQL 16 (`postgres:16-alpine`)
- **Infrastructure:** Docker, Docker Compose, Git & GitHub, `.env`-based configuration

## 4. Repository Structure

```text
Hr/
├── frontend/                  # React + TypeScript + Vite + Tailwind CSS app
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/        # Includes common/ApiStatusBadge.tsx
│   │   ├── config/
│   │   ├── context/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── layouts/           # MainLayout.tsx, DashboardLayout.tsx
│   │   ├── pages/             # Existing portal pages + Stage 1 placeholders/
│   │   ├── routes/            # AppRoutes.tsx
│   │   ├── services/          # api.ts (reusable backend API client)
│   │   ├── styles/
│   │   ├── types/
│   │   └── utils/
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── backend/                   # FastAPI backend & Alembic migrations
│   ├── app/
│   │   ├── api/v1/            # router.py + endpoints/health.py, system.py
│   │   ├── core/              # config.py, exceptions.py, logging.py
│   │   ├── database/          # base.py, session.py
│   │   ├── models/            # SQLAlchemy model registry
│   │   ├── schemas/           # Pydantic response schemas
│   │   ├── services/          # Business service layer (Stage 2+)
│   │   └── main.py
│   ├── alembic/               # Migration environment & versions/
│   ├── tests/                 # pytest test suite
│   ├── alembic.ini
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .env.example
├── ai_services/
│   └── resume_intelligence/
│       └── README.md
├── database/
│   └── README.md
├── docs/
│   └── README.md
├── .env.example
├── .gitignore
├── docker-compose.yml
├── README.md
└── Yogyata_Complete_Workflow_and_Technical_Specification (1).docx
```

## 5. Development Prerequisites

- **Node.js** 20+ (tested with v24.15.0) and **npm** 10+
- **Python** 3.11+ (tested with 3.11.9)
- **Docker** and **Docker Compose** (for PostgreSQL)
- **Git**

## 6. Environment Setup

Copy the example environment files and update local passwords before starting
services. **Never commit `.env` or `.env.local` files.**

```powershell
# Root (used by Docker Compose)
Copy-Item .env.example .env

# Backend (used when running FastAPI locally outside Docker)
Copy-Item backend\.env.example backend\.env

# Frontend (optional local override)
Copy-Item frontend\.env.example frontend\.env.local
```

Key variables:

| Variable | Description |
|---|---|
| `POSTGRES_DB` | PostgreSQL database name |
| `POSTGRES_USER` | PostgreSQL username |
| `POSTGRES_PASSWORD` | PostgreSQL password (set locally in `.env`) |
| `POSTGRES_PORT` | Exposed PostgreSQL host port (default `5432`) |
| `DATABASE_URL` | Full SQLAlchemy URL (`postgresql+psycopg://...`) |
| `CORS_ORIGINS` | Allowed frontend origins (comma-separated or JSON array) |
| `VITE_API_BASE_URL` | Backend base URL used by the frontend (default `http://localhost:8000/api/v1`) |

## 7. Starting PostgreSQL

```powershell
docker compose up -d postgres
docker compose ps
```

To stop services (data is persisted in volume `yogyata_postgres_data`):

```powershell
docker compose down
```

## 8. Backend Setup & Startup (FastAPI)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Alternatively, run PostgreSQL and the backend together via Docker Compose:

```powershell
docker compose up --build -d
```

### Database Migrations (Alembic)

Run from `backend/` with your virtual environment activated and PostgreSQL running:

```powershell
# Verify Alembic can connect and read the current revision
alembic current

# Generate a new migration (after adding models in app/models/)
alembic revision --autogenerate -m "describe change"

# Apply migrations
alembic upgrade head
```

## 9. Frontend Setup & Startup (React + Vite)

```powershell
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173/**. The footer displays a live API connectivity
indicator calling `GET /api/v1/health`.

### Initial Routes

- `/` — Landing page
- `/login` — Demo sign-in page (placeholder auth UI)
- `/register` — Demo registration page (placeholder UI)
- `/applicant/dashboard` — Stage 1 Applicant dashboard placeholder
- `/admin/dashboard` — Stage 1 Admin dashboard placeholder
- Additional existing prototype portal routes (`/jobs`, `/candidate/*`, `/recruiter/*`, `/reviewer/*`, `/hr/*`) remain intact.

## 10. API Documentation & Health Endpoints

With the backend running on port `8000`:

- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc
- **OpenAPI JSON:** http://localhost:8000/api/v1/openapi.json
- **Health check:** `GET http://localhost:8000/api/v1/health`
- **System info (includes live DB status):** `GET http://localhost:8000/api/v1/system/info`

## 11. Testing & Verification

### Frontend (from `frontend/`)

```powershell
npx tsc -b --noEmit
npm run lint
npm run build
```

### Backend (from `backend/` with `.venv` active)

```powershell
pytest -v
```

## 12. Git Collaboration Guidelines

- Never develop or push directly to `main`.
- Branch from `main` using descriptive names (e.g., `feature/project-bootstrap`,
  `feature/auth-rbac`, `fix/cors-config`).
- Keep commits small and meaningful (Conventional Commits style: `chore:`,
  `feat:`, `fix:`, `docs:`).
- Open pull requests for review before merging into `main`.
- Never commit `.env` files, credentials, `node_modules/`, `.venv/`, or
  uploaded candidate files.

## 13. Current Development Status

**Stage 1 — Project Foundation & Development Setup (Complete)**

Not yet implemented (scheduled for Stage 2+): production authentication & RBAC,
core business database schema, resume parsing, AI matching/scoring, job
application workflows, practical assessment engine, automated code evaluation,
offer generation, and onboarding APIs.
