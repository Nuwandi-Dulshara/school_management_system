
# EduSphere ERP – Complete School Management System

# Phase 01 – Project Foundation & Database Setup

## 1. Project Overview

Build an enterprise-level, modular, secure, scalable and
maintainable School Management ERP System named EduSphere.

The complete system will include:

- Global Public School Website
- School Administration Dashboard
- Teacher Portal
- Student Portal
- Parent Portal
- Academic Management
- Finance Management
- Human Resource Management
- Learning Management System
- School Operations
- Communication System
- AI Integration
- Reports and Analytics
- Multi-School Management

Read PROJECT_REQUIREMENTS.md before implementation.

Implement only Phase 01 during this development stage.

Do not implement the remaining phases prematurely.

---

## 2. Technology Stack

### Backend

- Java 21
- Spring Boot
- Spring MVC
- Spring Data JPA
- Hibernate
- Spring Security
- Jakarta Bean Validation
- Maven
- Maven Wrapper
- Flyway
- Spring Boot Actuator
- Swagger / OpenAPI
- JUnit 5
- Mockito

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- TanStack Query
- Axios
- React Hook Form
- Zod
- Lucide React
- Recharts
- i18next
- Vitest
- React Testing Library
- ESLint
- Prettier

### Database

- MySQL or MariaDB
- XAMPP
- phpMyAdmin
- Flyway Database Migrations

### Development Tools

- Google Antigravity
- VS Code
- Git
- GitHub
- Mailpit
- Postman or Bruno

Use free and lightweight development tools.

Do not require Docker, Kubernetes, Redis, paid cloud
services or microservices for Phase 01.

Use compatible stable dependency versions and lock them.

---

## 3. Architecture

Implement a Modular Monolith Architecture.

Architecture flow:

React Frontend
    |
REST API
    |
Spring Boot Backend
    |
Service Layer
    |
Repository Layer
    |
Spring Data JPA / Hibernate
    |
MySQL / MariaDB

Follow:

- Separation of concerns
- SOLID principles
- Clean code practices
- Dependency injection
- Domain-based modular architecture
- Reusable components
- Secure coding practices
- REST API best practices
- Database normalization
- Testable architecture

Avoid unnecessary architectural complexity.

---

## 4. Project Directory Structure

Create the following project structure:

EduSphere/
├── backend/
├── frontend/
├── database/
│   └── scripts/
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── database/
│   └── development/
├── scripts/
├── storage/
│   ├── uploads/
│   └── temp/
├── tests/
├── .github/
│   └── workflows/
├── .gitignore
├── .env.example
├── README.md
├── AGENTS.md
├── PROJECT_REQUIREMENTS.md
├── PROJECT_ROADMAP.md
├── PROJECT_STATUS.md
└── PHASE_01_PROJECT_FOUNDATION.md

Keep runtime uploads and secrets outside version control.

---

## 5. Environment Verification

Before generating the application:

1. Verify Java 21 availability.
2. Verify Node.js availability.
3. Verify npm availability.
4. Verify Git availability.
5. Verify XAMPP database availability.
6. Identify the actual database engine and version.
7. Verify the database port.
8. Check whether ports 8080 and 5173 are available.
9. Check existing project files.
10. Report missing dependencies.

Do not overwrite existing project files unnecessarily.

Do not silently install system-wide software.

Request approval before destructive operations.

---

## 6. Backend Foundation

Create a Spring Boot application.

Project configuration:

- Group: com.edusphere
- Artifact: edusphere-backend
- Package: com.edusphere
- Java: 21
- Build tool: Maven
- Packaging: JAR
- Default development port: 8080

Use the Maven Wrapper so that a global Maven installation
is not mandatory.

### Backend Package Structure

com.edusphere/
├── config/
├── common/
│   ├── dto/
│   ├── exception/
│   ├── response/
│   ├── validation/
│   └── util/
├── security/
├── infrastructure/
│   ├── persistence/
│   ├── storage/
│   └── monitoring/
└── modules/
    ├── system/
    ├── school/
    ├── identity/
    ├── academic/
    ├── admission/
    ├── student/
    ├── teacher/
    ├── attendance/
    ├── timetable/
    ├── examination/
    ├── learning/
    ├── finance/
    ├── hr/
    ├── payroll/
    ├── library/
    ├── transport/
    ├── hostel/
    ├── inventory/
    ├── medical/
    ├── discipline/
    ├── counseling/
    ├── sports/
    ├── event/
    ├── notification/
    ├── communication/
    ├── visitor/
    ├── document/
    ├── alumni/
    ├── canteen/
    ├── helpdesk/
    ├── cms/
    ├── ai/
    ├── reporting/
    ├── audit/
    └── backup/

Create only the module documentation or scaffolding
required for future development.

Do not implement empty business APIs and present them
as completed features.

Each future business module should contain appropriate:

- Controllers
- Services
- Repositories
- Entities
- DTOs
- Mappers
- Validators
- Tests

---

## 7. Backend Configuration

Create:

- application.yml
- application-dev.yml
- application-test.yml
- application-prod.yml

Configure:

- Environment profiles
- Database connectivity
- Flyway migrations
- JPA configuration
- UTF-8 encoding
- JSON serialization
- Logging
- CORS
- Request validation
- Actuator health checks
- API versioning

Use environment variables for credentials.

Do not hardcode passwords, tokens or API keys.

Disable automatic schema modification.

Use:

spring.jpa.hibernate.ddl-auto=validate

Flyway must manage database schema changes.

Disable SQL statement logging in production.

---

## 8. XAMPP Database Setup

Use the existing XAMPP database server.

Database name:

edusphere_db

Application database user:

edusphere_app

Migration database user:

edusphere_migration

Default database host:

localhost

Default database port:

3306

Verify the actual port and database engine before
configuring the application.

If XAMPP uses MariaDB, use a compatible MariaDB JDBC
driver and Flyway configuration.

If the installed database is MySQL, use the compatible
MySQL driver.

### Database Requirements

- UTF-8 / utf8mb4 character encoding
- InnoDB storage engine
- Primary keys
- Foreign keys
- Unique constraints
- Appropriate indexes
- Transaction support
- Consistent naming conventions
- UTC timestamps
- Least-privilege database users

Create:

database/scripts/initialize-database.sql

The initialization script must:

- Create the database safely.
- Support dedicated application and migration users.
- Document required database permissions.
- Avoid hardcoded real passwords.
- Avoid deleting existing databases or records.
- Be compatible with the detected database engine.

Do not use the XAMPP root account as the application
database account.

---

## 9. Flyway Database Migrations

Create migration files inside:

backend/src/main/resources/db/migration/

Initial migrations:

- V1__create_schools.sql
- V2__create_school_branches.sql
- V3__create_system_settings.sql
- V4__create_audit_events.sql

### Foundation Tables

#### schools

- id
- school_code
- school_name
- status
- created_at
- updated_at

#### school_branches

- id
- school_id
- branch_code
- branch_name
- status
- created_at
- updated_at

#### system_settings

- id
- school_id
- setting_key
- setting_value
- description
- created_at
- updated_at

#### audit_events

- id
- school_id
- actor_identifier
- action
- resource_type
- resource_identifier
- correlation_id
- created_at

Design appropriate data types, indexes, constraints
and foreign keys.

Prepare the schema for future multi-school isolation.

Do not claim that multi-school authorization is
implemented during Phase 01.

Do not create every future business table now.

Do not modify previously applied migrations.

Never run Flyway clean against an existing database.

---

## 10. Environment Variables

Create documented environment configuration examples.

Required backend variables:

APP_ENV=dev
SERVER_PORT=8080

DB_HOST=localhost
DB_PORT=3306
DB_NAME=edusphere_db
DB_USERNAME=edusphere_app
DB_PASSWORD=

DB_MIGRATION_USERNAME=edusphere_migration
DB_MIGRATION_PASSWORD=

APP_TIMEZONE=Asia/Colombo
APP_DEFAULT_LANGUAGE=en
APP_DEFAULT_CURRENCY=LKR

CORS_ALLOWED_ORIGINS=http://localhost:5173

STORAGE_PATH=./storage/uploads

MAIL_HOST=localhost
MAIL_PORT=1025

Required frontend variables:

VITE_APP_NAME=EduSphere
VITE_API_BASE_URL=http://localhost:8080/api/v1

Create:

- .env.example
- backend/.env.example
- frontend/.env.example

Document how Spring Boot receives environment variables
through PowerShell or a supported environment loader.

Do not assume Spring Boot automatically loads .env files.

Never commit actual .env files.

Do not expose backend secrets through VITE_ variables.

---

## 11. REST API Foundation

Use the following API prefix:

/api/v1

Implement:

GET /api/v1/system/status

GET /actuator/health

The system status endpoint should return:

- Application name
- Application version
- Service status
- Current timestamp

Do not expose sensitive environment information.

### Standard API Response

{
  "success": true,
  "message": "Operation successful",
  "data": {},
  "timestamp": "ISO-8601 timestamp"
}

### Standard Error Response

{
  "success": false,
  "message": "Request failed",
  "errorCode": "ERROR_CODE",
  "errors": [],
  "correlationId": "request identifier",
  "timestamp": "ISO-8601 timestamp"
}

Implement:

- Global exception handler
- Validation error handling
- Resource not found handling
- Access denied handling
- Internal server error handling
- Correlation ID support
- Consistent HTTP status codes

Do not expose stack traces to clients.

---

## 12. Swagger and API Documentation

Configure Springdoc OpenAPI.

Development URLs:

http://localhost:8080/swagger-ui/index.html

http://localhost:8080/v3/api-docs

Document:

- API title
- API version
- API description
- Available endpoints
- Request and response formats
- Error responses

Disable or restrict Swagger in production.

---

## 13. Frontend Foundation

Create a React + TypeScript application using Vite.

Configure:

- TypeScript strict mode
- Tailwind CSS
- shadcn/ui
- React Router
- Axios
- TanStack Query
- ESLint
- Prettier
- Vitest
- React Testing Library

Default development port:

5173

### Frontend Directory Structure

frontend/src/
├── app/
├── assets/
├── components/
│   ├── ui/
│   ├── common/
│   ├── layout/
│   └── feedback/
├── config/
├── features/
├── hooks/
├── layouts/
│   ├── PublicLayout.tsx
│   ├── AuthLayout.tsx
│   └── DashboardLayout.tsx
├── lib/
├── locales/
│   ├── en/
│   ├── si/
│   └── ta/
├── pages/
│   ├── public/
│   ├── auth/
│   └── errors/
├── routes/
├── services/
├── styles/
├── types/
├── utils/
├── App.tsx
└── main.tsx

Create reusable components.

Avoid large monolithic React components.

---

## 14. UI Design Foundation

Create a professional modern education ERP design system.

Design characteristics:

- Modern enterprise interface
- Clean and professional layout
- Responsive design
- Accessible typography
- Consistent spacing
- Reusable UI components
- Subtle animations
- Light and dark themes

### Default Color Palette

- Primary: #2563EB
- Secondary: #0F172A
- Accent: #14B8A6
- Success: #16A34A
- Warning: #F59E0B
- Error: #DC2626
- Light Background: #F8FAFC
- Dark Background: #0F172A

Use CSS variables and theme tokens.

### Shared UI Components

- Button
- Input
- Select
- Checkbox
- Card
- Dialog
- Dropdown
- Table
- Badge
- Alert
- Toast
- Tooltip
- Skeleton
- Loading Spinner
- Empty State
- Error State
- Breadcrumb
- Pagination
- Theme Toggle
- Language Selector

Implement keyboard accessibility and visible focus states.

---

## 15. Public Website Foundation

Prepare the Global Public Website layout.

Create:

- Responsive navigation bar
- School branding placeholder
- Basic hero section
- Footer
- Mobile navigation
- Theme selector
- Language selector

Prepare navigation for:

- Home
- About
- Academics
- Admissions
- News
- Events
- Gallery
- Contact
- Login

Implement a basic homepage that demonstrates
the application foundation.

Clearly identify future pages as not yet implemented.

Do not implement the complete public website or CMS.

Full implementation belongs to Phase 03.

Do not use real student information or photographs
without authorization.

---

## 16. Dashboard Layout Foundation

Prepare a reusable dashboard layout containing:

- Collapsible sidebar
- Top navigation bar
- Main content area
- Breadcrumbs
- Responsive mobile layout
- Notification icon
- User profile menu structure
- Theme switcher
- Language switcher

Prepare navigation configuration based on the complete
sidebar defined in PROJECT_REQUIREMENTS.md.

Do not expose protected dashboard content publicly.

A development-only layout preview may be provided,
but it must not contain sensitive data.

Do not implement actual role-specific dashboards yet.

Authentication belongs to Phase 02.

Dashboard implementation belongs to Phase 04.

---

## 17. Frontend Routing

Prepare the following routes:

- /
- /about
- /academics
- /admissions
- /news
- /events
- /gallery
- /contact
- /login
- /403
- /404
- /500

Implement the homepage and error pages.

Future routes may display clearly labeled
development placeholders.

Prepare route guards for future authentication.

Do not implement fake authentication or fake user sessions.

---

## 18. Internationalization

Configure i18next.

Supported languages:

- English: en
- Sinhala: si
- Tamil: ta

Default language:

English

Implement:

- Translation resource files
- Language switching
- Language preference persistence
- Fallback language
- Unicode support
- Suitable Sinhala and Tamil font fallbacks

Do not hardcode all UI text directly into components.

Translate the implemented Phase 01 interface.

---

## 19. Regional Configuration

Prepare configurable defaults for Sri Lankan schools.

- Timezone: Asia/Colombo
- Currency: LKR
- Display date format: DD/MM/YYYY
- Default language: English
- Supported languages: English, Sinhala, Tamil
- Academic grades: Grade 1–13
- Primary education
- Secondary education
- G.C.E. Ordinary Level
- G.C.E. Advanced Level

Do not hardcode academic structures into business logic.

Academic configuration will be implemented later.

---

## 20. Security Foundation

Configure basic Spring Security.

Requirements:

- Deny access to protected endpoints by default.
- Allow explicitly approved public endpoints.
- Configure development CORS.
- Configure appropriate security headers.
- Validate incoming requests.
- Prevent sensitive information exposure.
- Disable unnecessary endpoints.
- Restrict Actuator endpoint exposure.
- Prepare authentication architecture.
- Prepare authorization architecture.

Do not implement complete JWT authentication yet.

Do not implement fake users or hardcoded admin credentials.

Full authentication, refresh tokens, RBAC and
account management belong to Phase 02.

---

## 21. File Storage Foundation

Prepare configurable local file storage.

Create directories for:

- Images
- Documents
- Temporary files
- Reports
- Certificates

Prepare a storage service abstraction.

Requirements:

- Configurable storage location
- Safe path handling
- Path traversal prevention
- File size configuration
- File type configuration
- Unique stored filenames

Do not expose the complete storage directory publicly.

Do not implement unrestricted upload endpoints.

---

## 22. Logging and Monitoring

Configure:

- Application logging
- Error logging
- Request correlation IDs
- Database health monitoring
- Application health monitoring
- Development logging
- Production logging configuration

Never log:

- Passwords
- Authentication tokens
- Database credentials
- Sensitive student records
- Medical information
- Confidential counseling information

---

## 23. Testing

### Backend Tests

Implement tests for:

- Application configuration
- System status endpoint
- Global exception handler
- Request validation
- Security configuration
- Public endpoint access
- Protected endpoint rejection
- Database connectivity
- Flyway migrations

Use a dedicated test database for database integration tests.

Never execute destructive tests against the development
or production database.

### Frontend Tests

Implement tests for:

- Application rendering
- Public layout
- Navigation
- Theme switching
- Language switching
- Error pages
- API client
- Loading states
- Error states

Do not use fake passing tests.

Run all available tests and report actual results.

---

## 24. Git Configuration

Create a comprehensive .gitignore.

Exclude:

- .env
- Local credentials
- node_modules/
- target/
- dist/
- coverage/
- Runtime uploads
- Logs
- IDE-specific temporary files
- Database dumps containing sensitive data

Prepare GitHub Actions for:

- Backend compilation
- Backend unit tests
- Frontend linting
- Frontend type checking
- Frontend tests
- Frontend production build

Document any integration tests that require a database.

Do not push code to a remote repository without approval.

---

## 25. Documentation

Create and maintain:

README.md

AGENTS.md

PROJECT_REQUIREMENTS.md

PROJECT_ROADMAP.md

PROJECT_STATUS.md

docs/architecture/SYSTEM_ARCHITECTURE.md

docs/database/DATABASE_SETUP.md

docs/database/DATABASE_SCHEMA.md

docs/api/API_DOCUMENTATION.md

docs/development/DEVELOPMENT_SETUP.md

docs/development/CODING_STANDARDS.md

docs/development/SECURITY_GUIDELINES.md

docs/development/TESTING_GUIDE.md

README must include:

- Project introduction
- Technology stack
- Prerequisites
- XAMPP setup instructions
- Database initialization instructions
- Environment variable configuration
- Backend startup instructions
- Frontend startup instructions
- Testing instructions
- Troubleshooting
- Project structure
- Development roadmap

Preserve all original requirements.

---

## 26. Windows Development Scripts

Create PowerShell scripts:

scripts/check-environment.ps1

scripts/start-backend.ps1

scripts/start-frontend.ps1

scripts/check-health.ps1

scripts/run-tests.ps1

Scripts must:

- Work from documented project locations.
- Validate required configuration.
- Display understandable error messages.
- Avoid exposing credentials.
- Avoid destructive database operations.
- Avoid changing system security settings.

---

## 27. Development Commands

Backend:

cd backend
.\mvnw.cmd spring-boot:run

Frontend:

cd frontend
npm install
npm run dev

Backend tests:

cd backend
.\mvnw.cmd test

Frontend tests:

cd frontend
npm run test

Frontend production build:

npm run build

Expected development URLs:

Frontend:
http://localhost:5173

Backend:
http://localhost:8080

Health:
http://localhost:8080/actuator/health

API:
http://localhost:8080/api/v1/system/status

Swagger:
http://localhost:8080/swagger-ui/index.html

Document any required environment setup before
running these commands.

---

## 28. Acceptance Criteria

Phase 01 is complete only when:

- [ ] Environment requirements are verified.
- [ ] Project folder structure is created.
- [ ] Spring Boot backend compiles successfully.
- [ ] React frontend compiles successfully.
- [ ] XAMPP database connection works.
- [ ] Dedicated database users are configured.
- [ ] Flyway migrations execute successfully.
- [ ] Database schema validation succeeds.
- [ ] Health endpoint works.
- [ ] System status API works.
- [ ] Swagger documentation works.
- [ ] Frontend communicates with backend.
- [ ] Public homepage foundation works.
- [ ] Responsive layout works.
- [ ] Dark and light modes work.
- [ ] English language support works.
- [ ] Sinhala language support works.
- [ ] Tamil language support works.
- [ ] Security defaults are configured.
- [ ] Protected endpoints reject unauthorized requests.
- [ ] Environment variables are documented.
- [ ] No real credentials are committed.
- [ ] Backend tests pass.
- [ ] Frontend tests pass.
- [ ] Frontend linting passes.
- [ ] TypeScript type checking passes.
- [ ] Production build succeeds.
- [ ] Windows startup scripts are documented.
- [ ] README is complete.
- [ ] Project status is updated.

Mark an item complete only after verification.

---

## 29. Implementation Rules for Antigravity

1. Read PROJECT_REQUIREMENTS.md completely.
2. Inspect the current workspace.
3. Verify the development environment.
4. Create an implementation plan.
5. Identify dependencies and potential blockers.
6. Implement Phase 01 in small, logical steps.
7. Follow secure coding practices.
8. Preserve existing working functionality.
9. Use real database connectivity.
10. Do not create fake API responses to hide failures.
11. Do not hardcode credentials.
12. Do not delete existing user data.
13. Do not introduce paid dependencies.
14. Run automated tests.
15. Fix compilation and configuration errors.
16. Verify frontend and backend integration.
17. Update all relevant documentation.
18. Report incomplete features honestly.
19. Stop after Phase 01.
20. Wait for approval before starting Phase 02.

---

## 30. Final Deliverables

Provide:

- Complete Phase 01 source code
- Backend foundation
- Frontend foundation
- Database initialization scripts
- Flyway migrations
- Environment configuration examples
- Public website foundation
- Dashboard layout foundation
- Internationalization foundation
- Security foundation
- Automated tests
- Development scripts
- Architecture documentation
- API documentation
- Database documentation
- Updated project roadmap

Create:

docs/PHASE_01_COMPLETION_REPORT.md

The completion report must contain:

- Implementation summary
- Created files
- Modified files
- Installed dependencies
- Database migrations
- Available API endpoints
- Test results
- Build results
- Security checks
- Known limitations
- Unresolved issues
- Manual configuration requirements
- Instructions to run the project
- Phase 02 readiness assessment

Do not claim completion if required checks fail.

---

## 31. Next Development Phase

Phase 02 – Authentication, Authorization & Security

Do not start Phase 02 until Phase 01 has been
verified and approved by the project owner.
