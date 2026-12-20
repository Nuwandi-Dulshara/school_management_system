# EduSphere ERP – Test Suites Overview

Automated tests in EduSphere ERP are organized by architectural layer and executed safely against isolated test databases and browser-simulated environments:

- **Backend Unit & Integration Tests**: Located in `backend/src/test/java/com/edusphere/`.
  - Uses Spring profile `test` (`application-test.yml`), which connects exclusively to `edusphere_test_db` and NEVER modifies `edusphere_db`.
  - Executes real Flyway migrations (`V1`–`V4`), Hibernate `ddl-auto=validate` schema verification, MockMvc security & exception contract tests, and local file storage traversal tests.
- **Frontend Unit & Component Tests**: Located in `frontend/src/__tests__/`.
  - Uses Vitest + React Testing Library + `jsdom` to verify rendering, routing, dark/light theme persistence, English/Sinhala/Tamil (`i18next`) translation switching, Axios correlation/error envelopes, and loading/error states.
- **Unified Runner**: Run `.\scripts\run-tests.ps1` from the repository root.

See `docs/development/TESTING_GUIDE.md` for full testing instructions.

