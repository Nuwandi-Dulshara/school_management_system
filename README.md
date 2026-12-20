# EduSphere ERP – Enterprise School Management System

EduSphere ERP is an enterprise-level, modular, secure, trilingual (**English, Sinhala, Tamil**) School Management System built on a **Modular Monolith Architecture** using **Java 21, Spring Boot 3.4, React 18, TypeScript, Tailwind CSS, shadcn/ui, and MariaDB/MySQL (XAMPP)**.

> **Current Stage**: **Phase 01 – Project Foundation & Database Setup**  
> Future business modules (Authentication/RBAC in Phase 02, Public CMS in Phase 03, Role Dashboards in Phase 04, Academics/Finance/HR/LMS/Operations in Phases 05–10) are scaffolded cleanly without fake endpoints or mock credentials.

---

## 1. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Java 21, Spring Boot 3.4.4, Spring MVC, Spring Data JPA, Hibernate 6 (`ddl-auto=validate`), Spring Security, Jakarta Bean Validation, Flyway, Spring Boot Actuator, Springdoc OpenAPI 3 / Swagger UI, Maven Wrapper (`mvnw`), JUnit 5, Mockito |
| **Frontend** | React 18.3, TypeScript 5.7 (`strict`), Vite 6, Tailwind CSS 3.4, shadcn/ui (Radix UI), React Router 6, TanStack Query 5, Axios, React Hook Form, Zod, Lucide React, Recharts, `i18next` (`en` / `si` / `ta`), Vitest, React Testing Library, ESLint 9, Prettier |
| **Database** | XAMPP MariaDB 10.11+ / MySQL 8+ (`utf8mb4`, `InnoDB`, UTC timestamps, least-privilege `edusphere_app` & `edusphere_migration` accounts) |
| **Tooling & CI** | Windows PowerShell operational scripts (`scripts/*.ps1`), GitHub Actions CI (`.github/workflows/ci.yml`), Mailpit (dev SMTP ready) |

---

## 2. Prerequisites

1. **Java 21 (JDK 21)** installed with `JAVA_HOME` configured and `%JAVA_HOME%\bin` in `PATH`.
2. **Node.js `20+` / `22.x` LTS** and **npm `10+` / `11+`**.
3. **XAMPP** with **MariaDB / MySQL** running on port `3306`.
4. **Git** `2.40+`.
5. Ports `8080` (backend) and `5173` (frontend) available.

Run the environment checker from the repository root:
```powershell
.\scripts\check-environment.ps1
```

---

## 3. XAMPP & Database Initialization

1. Open **XAMPP Control Panel** and start **MySQL** (MariaDB `10.11+` on port `3306`).
2. Review [database/scripts/initialize-database.sql](database/scripts/initialize-database.sql). Copy it locally outside version control, replace `<REPLACE_WITH_STRONG_MIGRATION_PASSWORD>` and `<REPLACE_WITH_STRONG_APP_PASSWORD>` with strong local passwords, and execute it as `root`:
   ```powershell
   Get-Content path\to\local-init.sql | & "D:\softwares\xampp\mysql\bin\mysql.exe" -u root -h 127.0.0.1 -P 3306
   ```
   This non-destructively creates `edusphere_db`, `edusphere_test_db`, `edusphere_migration` (Flyway DDL+DML), and `edusphere_app` (runtime DML only) without touching any existing XAMPP databases.

---

## 4. Environment Variable Configuration

1. Copy `.env.example` to `.env` in the workspace root:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Populate `DB_PASSWORD` (for `edusphere_app`) and `DB_MIGRATION_PASSWORD` (for `edusphere_migration`) in `.env`.
3. **Important**: Spring Boot does **not** load `.env` automatically. Use `.\scripts\start-backend.ps1` (or `.\scripts\run-tests.ps1`), which safely loads `.env` into process environment variables before launching Maven, or configure environment variables directly in your shell/IDE.
4. Never commit `.env` files, and never put secrets in `VITE_*` variables.

---

## 5. Starting the Application

### Backend (`http://localhost:8080`)
Using the PowerShell startup script (recommended — loads `.env` automatically):
```powershell
.\scripts\start-backend.ps1
```
Or manually after exporting environment variables in your shell:
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

### Frontend (`http://localhost:5173`)
Using the PowerShell startup script:
```powershell
.\scripts\start-frontend.ps1
```
Or manually:
```powershell
cd frontend
npm install
npm run dev
```

### Key Development URLs
- **Public Website & Live Status UI**: `http://localhost:5173`
- **Dev-Only Dashboard Shell Preview**: `http://localhost:5173/dev/dashboard-preview`
- **System Status REST API**: `http://localhost:8080/api/v1/system/status`
- **Actuator Health Check**: `http://localhost:8080/actuator/health`
- **Swagger UI (Dev only)**: `http://localhost:8080/swagger-ui/index.html`
- **OpenAPI JSON (Dev only)**: `http://localhost:8080/v3/api-docs`

---

## 6. Testing, Linting & Production Builds

Run the complete verification suite (backend tests on `edusphere_test_db` + frontend lint, typecheck, tests, and production build):
```powershell
.\scripts\run-tests.ps1
```

Or run individual commands:
```powershell
# Backend tests (requires env vars + XAMPP MariaDB running)
cd backend
.\mvnw.cmd test

# Frontend checks
cd frontend
npm run lint
npm run typecheck
npm run test
npm run build
```

---

## 7. Project Structure

```text
school_management_system/
├── backend/                     # Java 21 + Spring Boot 3.4 Modular Monolith
├── frontend/                    # React + TypeScript + Vite + Tailwind + shadcn/ui + i18next
├── database/scripts/            # Safe MariaDB/MySQL initialization SQL
├── docs/                        # Architecture, API, Database, Development & Phase reports
├── scripts/                     # Windows PowerShell environment, startup, health & test scripts
├── storage/                     # Local runtime upload & temp directories (gitignored payloads)
├── tests/                       # Cross-layer testing overview
├── .github/workflows/ci.yml     # GitHub Actions CI pipeline
├── .env.example                 # Root environment variable template
├── AGENTS.md                    # Engineering & AI agent governance rules
├── PROJECT_REQUIREMENTS.md      # Preserved project requirements
├── PHASE_01_PROJECT_FOUNDATION.md
├── PROJECT_ROADMAP.md           # 10-phase delivery roadmap
└── PROJECT_STATUS.md            # Live verification & phase status tracker
```

---

## 8. Troubleshooting

- **`JDK 21 is not available at JAVA_HOME`**: Install JDK 21, verify `Test-Path "$env:JAVA_HOME\bin\java.exe"`, and restart your terminal so `JAVA_HOME` refreshes.
- **`Database server is not listening on port 3306`**: Start MySQL/MariaDB in XAMPP Control Panel and re-run `.\scripts\check-environment.ps1`.
- **`Access denied for user 'edusphere_app'@'localhost'`**: Confirm `DB_PASSWORD` and `DB_MIGRATION_PASSWORD` in `.env` match the passwords provisioned with `database/scripts/initialize-database.sql`, and launch via `.\scripts\start-backend.ps1`.
- **Frontend shows `Backend Unreachable`**: Verify the backend is running on port `8080` (`.\scripts\check-health.ps1`) and `CORS_ALLOWED_ORIGINS` includes `http://localhost:5173`.

---

## 9. Documentation Index

- [System Architecture](docs/architecture/SYSTEM_ARCHITECTURE.md)
- [Database Setup](docs/database/DATABASE_SETUP.md) & [Database Schema](docs/database/DATABASE_SCHEMA.md)
- [REST API Documentation](docs/api/API_DOCUMENTATION.md)
- [Development Setup](docs/development/DEVELOPMENT_SETUP.md)
- [Coding Standards](docs/development/CODING_STANDARDS.md)
- [Security Guidelines](docs/development/SECURITY_GUIDELINES.md)
- [Testing Guide](docs/development/TESTING_GUIDE.md)
- [Project Roadmap](PROJECT_ROADMAP.md) & [Project Status](PROJECT_STATUS.md)

