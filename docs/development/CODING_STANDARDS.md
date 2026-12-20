# EduSphere ERP – Coding Standards

## 1. Backend (Java 21 & Spring Boot)

- **Language Level**: Java 21 (`--release 21`). Use `record` types for immutable DTOs, properties, and value objects.
- **Dependency Injection**: Use constructor injection exclusively; never use `@Autowired` field injection in production code.
- **Layering & Modularity**:
  - `Controller` -> `Service` (interface + implementation) -> `Repository` -> `Entity`.
  - Never return JPA `@Entity` objects directly from REST controllers; always map to DTOs wrapped in `ApiResponse<T>`.
- **Validation & Error Handling**:
  - Validate request bodies (`@Valid`) and query/path parameters (`@Validated` + Jakarta constraints).
  - Throw typed `ApplicationException` subclasses (`ResourceNotFoundException`, `BadRequestException`, `StorageException`) handled centrally by `GlobalExceptionHandler`.
- **Timestamps**: Use `java.time.Instant` (UTC) across entities and API payloads; rely on injected `java.time.Clock` for deterministic testing.

---

## 2. Frontend (React, TypeScript, Tailwind CSS, shadcn/ui)

- **TypeScript Strictness**: `"strict": true`, `"noUnusedLocals": true`, `"noUnusedParameters": true`. Avoid `any`.
- **Component Granularity**: Build focused, reusable components (<250 lines). Place shared design primitives in `src/components/ui/`, cross-cutting controls in `src/components/common/`, and vertical slices in `src/features/<domain>/`.
- **Accessibility**:
  - Provide visible keyboard focus rings (`focus-visible:ring-2`).
  - Include `aria-label` on icon-only buttons and proper landmark elements (`<header>`, `<nav>`, `<main>`, `<footer>`).
- **Internationalization**:
  - Never hardcode user-facing English strings directly in page/layout JSX; define translation keys in `src/locales/{en,si,ta}/translation.json`.
- **Formatting & Linting**:
  - `npm run lint` (ESLint 9 flat config) and `npm run typecheck` (`tsc --noEmit`) must pass with zero errors.

