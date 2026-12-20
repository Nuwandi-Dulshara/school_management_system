# EduSphere ERP – Security Guidelines

## 1. Principle of Least Privilege

- **Deny-by-Default HTTP Security**: `SecurityConfig` requires authentication for every endpoint unless explicitly allowlisted (`GET /api/v1/system/status`, `GET /actuator/health`, and dev-only Swagger docs).
- **Database Role Separation**:
  - `edusphere_app` possesses `SELECT, INSERT, UPDATE, DELETE` privileges only—it cannot execute DDL (`DROP`, `ALTER`, `TRUNCATE`).
  - `edusphere_migration` is used solely by Flyway at startup, with `spring.flyway.clean-disabled=true`.

## 2. Secret & Credential Hygiene

- Never hardcode passwords, tokens, or keys in `.yml`, `.java`, `.ts`, `.sql`, or `.ps1` files.
- Keep `.env` excluded via `.gitignore`.
- Never prefix sensitive variables with `VITE_`; all `VITE_*` values are compiled into client-facing JavaScript bundles.

## 3. Input Validation & Output Sanitization

- Validate all incoming HTTP payloads and parameters via Jakarta Bean Validation (`@Valid`, `@Pattern`, `@SafeCode`).
- Sanitize incoming `X-Correlation-ID` headers (`^[A-Za-z0-9._-]{1,64}$`) before writing to SLF4J MDC or response headers to prevent CRLF / log injection.
- Never return stack traces, exception class names, SQL fragments, or Actuator environment dumps (`management.endpoint.health.show-details: never`) to clients.

## 4. Safe File Storage

- Store uploaded assets outside the web root using UUID filenames (`LocalFileStorageService`).
- Reject `..`, `/`, `\`, and null-byte characters in filenames, normalize paths, and verify `resolvedPath.startsWith(categoryRoot)` before reading or writing.
- Enforce extension allowlists and maximum byte limits.

## 5. Logging Redaction Policy

Never log:
- Passwords, hashes, JWTs, refresh tokens, or session secrets
- Database credentials or connection strings containing passwords
- Student personal records, medical/sickbay details, or confidential counseling notes

