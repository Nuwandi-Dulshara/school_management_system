# EduSphere ERP – Windows Development Setup Guide

## 1. Prerequisites

- **Java**: JDK 21 (`JAVA_HOME` pointing to JDK 21 root and `%JAVA_HOME%\bin` in `PATH`)
- **Node.js & npm**: Node.js `20+` / `22.x` LTS and npm `10+` / `11+`
- **Database**: XAMPP MySQL / MariaDB `10.11+` listening on port `3306`
- **Git**: Git `2.40+`
- **Optional Local SMTP**: Mailpit (`localhost:1025`) for future email testing

Verify your workstation anytime with:
```powershell
.\scripts\check-environment.ps1
```

---

## 2. How Spring Boot Receives Environment Variables

Spring Boot **does not** automatically load `.env` files from disk. Choose one of these supported mechanisms on Windows:

1. **Recommended – PowerShell Startup Script**:
   `.\scripts\start-backend.ps1` parses the root `.env` (or `backend/.env`) into process-scoped environment variables (`[Environment]::SetEnvironmentVariable(..., 'Process')`) before invoking `.\mvnw.cmd spring-boot:run`.
2. **Manual PowerShell Session**:
   ```powershell
   $env:DB_USERNAME="edusphere_app"
   $env:DB_PASSWORD="<your_local_app_password>"
   $env:DB_MIGRATION_USERNAME="edusphere_migration"
   $env:DB_MIGRATION_PASSWORD="<your_local_migration_password>"
   cd backend
   .\mvnw.cmd spring-boot:run
   ```
3. **IDE Run Configuration (IntelliJ IDEA / VS Code)**:
   Configure environment variables in your non-committed local run configuration or attach an EnvFile plugin pointing to your gitignored `.env`.

---

## 3. Running Services Locally

### Start Backend (`http://localhost:8080`)
```powershell
.\scripts\start-backend.ps1
```

### Start Frontend (`http://localhost:5173`)
```powershell
.\scripts\start-frontend.ps1
```

### Verify Live Endpoints
```powershell
.\scripts\check-health.ps1
```

