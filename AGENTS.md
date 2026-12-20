# AGENTS.md – EduSphere ERP Engineering & Agent Governance

This document defines mandatory architectural, security, and operational rules for human engineers and AI coding agents working on **EduSphere ERP**.

---

## 1. Core Architectural Mandates

1. **Modular Monolith Boundary Discipline**:
   - Backend code resides in `backend/src/main/java/com/edusphere/`.
   - Domain modules live under `com.edusphere.modules.<module>` (`system`, `school`, `identity`, `academic`, `admission`, `student`, `teacher`, `attendance`, `timetable`, `examination`, `learning`, `finance`, `hr`, `payroll`, `library`, `transport`, `hostel`, `inventory`, `medical`, `discipline`, `counseling`, `sports`, `event`, `notification`, `communication`, `visitor`, `document`, `alumni`, `canteen`, `helpdesk`, `cms`, `ai`, `reporting`, `audit`, `backup`).
   - Do **not** introduce microservices, Docker-only hard dependencies, Kubernetes, or paid cloud services unless explicitly approved in a future phase.
2. **Zero Fake / Zero Mock Feature Policy**:
   - Never implement empty REST endpoints or mocked responses and claim a business module is complete.
   - Never create fake authentication sessions, fake JWT tokens, or hardcoded administrator accounts.
   - Unimplemented UI routes must explicitly display a honest future-phase placeholder badge.

---

## 2. Database & Migration Safety Rules

1. **Flyway Owns Schema Changes**:
   - `spring.jpa.hibernate.ddl-auto=validate` must remain enforced across all profiles (`dev`, `test`, `prod`).
   - Every schema change requires a new versioned migration in `backend/src/main/resources/db/migration/V<N>__<description>.sql`.
   - **Never** edit or delete an already-applied Flyway migration.
   - **Never** run `flyway clean` (`spring.flyway.clean-disabled=true` is enforced).
2. **Non-Destructive Database Operations**:
   - Never drop existing XAMPP databases or truncate/delete user records.
   - Automated backend integration tests must run strictly against `edusphere_test_db` (`@ActiveProfiles("test")`), never `edusphere_db`.
3. **Least-Privilege Accounts**:
   - Never use XAMPP `root` in application configuration.
   - Flyway migrations run as `edusphere_migration`; runtime JPA queries run as `edusphere_app` (DML only).

---

## 3. Security & Secrets Management

- Never commit `.env` files, database passwords, JWT secrets, or API keys.
- Remember that Spring Boot does **not** load `.env` files automatically; pass variables via `scripts/start-backend.ps1`, IDE run configurations, or OS environment variables.
- Never place backend secrets into `VITE_*` frontend variables.
- Never log passwords, tokens, database credentials, student grades/PII, medical records, or confidential counseling notes.
- Maintain `X-Correlation-ID` propagation across every HTTP request and error response, and never leak stack traces to API clients.

---

## 4. Verification Gate Before Completing Any Phase

Before marking any phase or task complete:
1. Verify Flyway migrations and `ddl-auto=validate` against real MariaDB/MySQL.
2. Run backend tests: `cd backend; .\mvnw.cmd test`
3. Run frontend lint, typecheck, tests, and build:
   - `cd frontend; npm run lint`
   - `cd frontend; npm run typecheck`
   - `cd frontend; npm run test`
   - `cd frontend; npm run build`
4. Verify live frontend-to-backend integration without mock overrides.
5. Wait for explicit project owner approval before starting the next development phase.

