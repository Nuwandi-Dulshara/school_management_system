# EduSphere ERP – System Architecture

## 1. Architectural Style: Modular Monolith

EduSphere ERP adopts a **Modular Monolith Architecture** to provide strong domain boundaries, transactional consistency, low operational overhead on local Windows/XAMPP environments, and a clean evolutionary path without premature microservice complexity.

```
React + TypeScript SPA (Port 5173)
        │  HTTPS / REST JSON (/api/v1) + X-Correlation-ID
        ▼
Spring Security Filter Chain & CorrelationIdFilter
        │
        ▼
Domain Module Controllers (Jakarta Validation + OpenAPI)
        │
        ▼
Domain Module Services (Transaction Boundaries & Business Rules)
        │
        ▼
Spring Data JPA Repositories / Hibernate 6 (ddl-auto=validate)
        │
        ├──► Runtime Pool (edusphere_app: DML only)
        └──► Flyway Startup Runner (edusphere_migration: DDL + DML)
                │
                ▼
        XAMPP MariaDB 10.11+ (edusphere_db, utf8mb4, InnoDB, UTC)
```

---

## 2. Backend Package Organization (`com.edusphere`)

- `config/` – Typed `@ConfigurationProperties` (`EduSphereProperties`), UTC `Clock`, and conditional OpenAPI setup.
- `common/` – Standard `ApiResponse<T>` and `ApiErrorResponse` envelopes, `GlobalExceptionHandler`, `CorrelationIdFilter`, and custom Jakarta Bean Validation annotations (`@SafeCode`).
- `security/` – Deny-by-default stateless `SecurityFilterChain`, JSON `401`/`403` handlers, CORS policy, security headers, and `AuthenticationFacade` boundary for Phase 02.
- `infrastructure/`
  - `persistence/` – `BaseAuditableEntity` (UTC timestamps) and `RecordStatus`.
  - `storage/` – `StorageService` & `LocalFileStorageService` with category isolation (`images`, `documents`, `temp`, `reports`, `certificates`), path traversal protection, extension allowlisting, size limits, and UUID filenames.
  - `monitoring/` – `StorageHealthIndicator` integrated with Spring Boot Actuator.
- `modules/` – 35 isolated business domains. In Phase 01, `system`, `school`, and `audit` provide foundation entities/endpoints, while the remaining 32 modules contain clean `package-info.java` boundary specifications without fake APIs.

---

## 3. Frontend Architecture (`frontend/src`)

- `app/` – Root providers (`QueryClientProvider`, `ThemeProvider`, Radix `TooltipProvider` & `ToastProvider`).
- `components/` – Reusable accessible primitives (`ui/` shadcn/ui components, `common/` theme/language/brand controls, `layout/` navbar/footer/sidebar/topbar, `feedback/` spinner/empty/error states).
- `config/` – Typed environment loader (`env.ts`), Sri Lankan regional defaults (`regional.ts`), complete 35-module navigation hierarchy (`navigation.ts`), and `i18next` setup (`i18n.ts`).
- `features/` – Vertical feature slices (`features/system/SystemStatusCard` & `useSystemStatus`).
- `layouts/` – `PublicLayout`, `AuthLayout`, and responsive collapsible `DashboardLayout`.
- `lib/` – `apiClient` Axios instance injecting `X-Correlation-ID` and `Accept-Language` headers and normalizing `ApiErrorResponse` into `ApiClientError`.
- `locales/` – Complete English (`en`), Sinhala (`si`), and Tamil (`ta`) translation dictionaries.
- `routes/` – `AppRouter` and `ProtectedRoute` guard (denying unauthenticated `/dashboard/*` access by default).

