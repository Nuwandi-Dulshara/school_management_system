# EduSphere ERP – REST API Documentation (Phase 01)

## 1. Base URLs & Versioning

- **REST API Prefix**: `http://localhost:8080/api/v1`
- **Actuator Health**: `http://localhost:8080/actuator/health`
- **Swagger UI (Dev/Test only)**: `http://localhost:8080/swagger-ui/index.html`
- **OpenAPI 3 JSON (Dev/Test only)**: `http://localhost:8080/v3/api-docs`

Swagger UI and `/v3/api-docs` are automatically disabled when `APP_ENV=prod`.

---

## 2. Correlation Tracing

Every request supports the `X-Correlation-ID` HTTP header:
- If the caller supplies a valid safe `X-Correlation-ID` (`^[A-Za-z0-9._-]{1,64}$`), the backend preserves it in SLF4J MDC logs, echoes it in the `X-Correlation-ID` response header, and embeds it in any error payload.
- If omitted or malformed, the backend generates a new UUID v4 automatically.

---

## 3. Standard Envelopes

### Successful Response (`200 OK`)
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    "applicationName": "EduSphere",
    "version": "0.1.0",
    "status": "UP",
    "timestamp": "2026-12-20T01:00:00Z"
  },
  "timestamp": "2026-12-20T01:00:00Z"
}
```

### Error Response (`4xx` / `5xx`)
```json
{
  "success": false,
  "message": "Request validation failed",
  "errorCode": "VALIDATION_ERROR",
  "errors": [
    {
      "field": "client",
      "message": "client must contain 2-32 alphanumeric, hyphen, or underscore characters"
    }
  ],
  "correlationId": "7f8c2a1e-4b3d-4e5f-9a1b-2c3d4e5f6a7b",
  "timestamp": "2026-12-20T01:00:00Z"
}
```

---

## 4. Phase 01 Available Endpoints

| Method | Path | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/system/status` | Public | Verifies live database connectivity and returns application name, version, operational state (`UP`), and UTC timestamp without exposing sensitive environment details. Optional query parameter: `client` (`^[A-Za-z0-9_-]{2,32}$`). |
| `GET` | `/actuator/health` | Public | Spring Boot Actuator health probe (`{"status":"UP"}`). Component details are hidden from anonymous callers (`show-details: never`). |
| `ANY` | `/api/v1/**` (all other routes) | Protected | Denied by default (`401 UNAUTHORIZED` JSON envelope) until Phase 02 JWT authentication and RBAC are enabled. |

