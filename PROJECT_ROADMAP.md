# EduSphere ERP – Project Development Roadmap

EduSphere ERP is delivered incrementally in strictly gated engineering phases. Each phase requires full automated verification and explicit owner approval before the next phase starts.

---

## Phase Overview

| Phase | Title | Scope Summary | Status |
| :--- | :--- | :--- | :--- |
| **Phase 01** | **Project Foundation & Database Setup** | Modular monolith structure, Spring Boot 3 / Java 21 foundation, MariaDB least-privilege users, Flyway `V1`–`V4`, security baseline, React + TypeScript + Tailwind + shadcn/ui + trilingual `i18next` (`en`/`si`/`ta`), public & dashboard layout shells, automated tests, CI, and Windows scripts. | **In Final Verification** |
| **Phase 02** | **Authentication, Authorization & Security** | User identity schema, password hashing (Argon2/BCrypt), JWT access & refresh tokens, Role-Based Access Control (RBAC), multi-school tenant authorization context, account lockouts, and security audit logging. | **Planned (Awaiting Approval)** |
| **Phase 03** | **Global Public School Website & CMS** | Dynamic school homepage, About, Academics, Admissions info, News, Events, Photo Gallery, Contact inquiries, and administrative CMS publishing workflows. | **Planned** |
| **Phase 04** | **Role-Specific Dashboards & Institution Setup** | School Administration Dashboard, Teacher Portal, Student Portal, Parent Portal, school/branch management, and configurable system settings UI. | **Planned** |
| **Phase 05** | **Academic & Student Lifecycle Management** | Configurable academic years, terms, Sri Lankan Grade 1–13 / O/L / A/L structures, subjects, classes, admissions workflow, student & guardian profiles, and teacher allocations. | **Planned** |
| **Phase 06** | **Attendance, Timetable & Examinations** | Daily student/staff attendance, class timetables, substitutions, continuous assessments, term examinations, grading scales, and report cards. | **Planned** |
| **Phase 07** | **Learning Management System (LMS)** | Course modules, lesson materials, homework/assignments, submissions, grading feedback, and learning resources. | **Planned** |
| **Phase 08** | **Finance, Human Resources & Payroll** | Fee structures, LKR invoicing, payment receipts, scholarships, staff HR records, leave management, payroll calculation, and payslips. | **Planned** |
| **Phase 09** | **Campus Operations & Student Welfare** | Library, Transport, Hostel, Inventory, Canteen, Medical/Sickbay, Discipline, Confidential Counseling, Sports/Clubs, Visitor Gate Pass, Documents/Certificates, Alumni, and Helpdesk. | **Planned** |
| **Phase 10** | **Communications, AI Integration & Enterprise Analytics** | In-app/email/SMS notifications, circulars, AI academic insights, regulatory/ministry reporting, multi-school executive analytics, and backup management. | **Planned** |

