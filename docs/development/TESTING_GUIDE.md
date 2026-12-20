# EduSphere ERP – Automated Testing Guide

## 1. Test Philosophy

- **Real Verification Only**: No fake assertions (`assertTrue(true)`) or mocked database drivers that mask real MariaDB SQL or Hibernate `ddl-auto=validate` issues.
- **Database Isolation**: Backend `@SpringBootTest` integration tests always activate `@ActiveProfiles("test")`, connecting strictly to `edusphere_test_db` and rolling back mutations via `@Transactional`. They **never** modify `edusphere_db`.

---

## 2. Running All Tests

From the workspace root in PowerShell:
```powershell
.\scripts\run-tests.ps1
```

Or selectively:
```powershell
.\scripts\run-tests.ps1 -BackendOnly
.\scripts\run-tests.ps1 -FrontendOnly
```

---

## 3. Backend Test Suites (`backend/src/test/java/com/edusphere/`)

Prerequisite: XAMPP MariaDB running on port `3306` with `edusphere_test_db` initialized and `.env` variables loaded.

```powershell
cd backend
.\mvnw.cmd test
```

Covered suites:
- `EduSphereApplicationIntegrationTest` – Context startup & `@Validated` configuration binding.
- `FlywayAndSchemaIntegrationTest` – Real Flyway `V1`–`V4` execution on `edusphere_test_db`, Hibernate schema validation, and entity relationship persistence (`School`, `SchoolBranch`, `SystemSetting`, `AuditEvent`).
- `SystemStatusControllerIntegrationTest` – `GET /api/v1/system/status` contract, `X-Correlation-ID` propagation & sanitization, and query validation (`400 VALIDATION_ERROR`).
- `SecurityIntegrationTest` – Public endpoints, security headers (`X-Content-Type-Options`, `X-Frame-Options`), `401` rejection on protected APIs & unexposed Actuator routes, Swagger availability in `test`/`dev`, and CORS preflight.
- `GlobalExceptionHandlerIntegrationTest` – `400`, `403`, `404`, and stack-trace-free `500` error envelopes.
- `LocalFileStorageServiceTest` – Directory initialization, UUID storage, path traversal blocking, extension allowlisting, and max size enforcement.

---

## 4. Frontend Quality & Test Suites (`frontend/src/__tests__/`)

```powershell
cd frontend
npm run lint
npm run typecheck
npm run test
npm run build
```

Covered suites:
- `AppAndNavigation.test.tsx` – Homepage hero, regional summary, public layout navigation, Phase 03/02 placeholders, and `/dashboard` route guard (`-> /403`).
- `ThemeAndLanguage.test.tsx` – Light/Dark mode switching & `localStorage` persistence; dynamic English (`en`), Sinhala (`si`), and Tamil (`ta`) translation switching & `<html lang>` updates.
- `ErrorPages.test.tsx` – `403`, `404` (including catch-all routes), and `500` error views.
- `ApiClientAndStates.test.tsx` – Axios `X-Correlation-ID` injection, `ApiErrorResponse` -> `ApiClientError` normalization, loading skeleton/spinner state, error alert state, and retry recovery.

