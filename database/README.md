# Yogyata Database Infrastructure

PostgreSQL is the primary relational database for Yogyata.

## Local Development (Docker Compose)

1. Copy the root environment template:

   ```bash
   cp .env.example .env
   ```

   Set a local `POSTGRES_PASSWORD` (and matching password inside `DATABASE_URL`)
   in `.env`. Never commit `.env`.

2. Start PostgreSQL:

   ```bash
   docker compose up -d postgres
   ```

3. Confirm the container is healthy:

   ```bash
   docker compose ps
   ```

4. Stop PostgreSQL (preserving data volume `yogyata_postgres_data`):

   ```bash
   docker compose down
   ```

## Schema & Migrations

- ORM base metadata and naming conventions live in
  [`backend/app/database/base.py`](../backend/app/database/base.py).
- Future ORM models are registered in
  [`backend/app/models/__init__.py`](../backend/app/models/__init__.py).
- Migrations are managed by Alembic in
  [`backend/alembic/`](../backend/alembic/).
- No business tables are created in Stage 1. Core tables (users, roles, jobs,
  applications, resumes, assessments, onboarding) will be introduced starting in
  Stage 2.
