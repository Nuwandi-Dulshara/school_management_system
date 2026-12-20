# EduSphere ERP – Database Setup Guide (XAMPP MariaDB / MySQL)

## 1. Detected Environment

- **XAMPP Distribution**: `8.4.27-0` (`D:\softwares\xampp`)
- **Database Engine**: **MariaDB 10.11.16** (`mysqld.exe` on port `3306`)
- **Character Set / Collation**: `utf8mb4` / `utf8mb4_unicode_ci`
- **Storage Engine**: `InnoDB`
- **Timestamp Standard**: All persisted timestamps use `DATETIME(6)` in **UTC**.

---

## 2. Dedicated Databases & Least-Privilege Accounts

EduSphere never uses the XAMPP `root` account for application execution or schema migrations:

| Account / Database | Purpose | Granted Privileges |
| :--- | :--- | :--- |
| `edusphere_db` | Primary development/runtime database | `utf8mb4_unicode_ci` |
| `edusphere_test_db` | Dedicated automated test database (`test` profile) | `utf8mb4_unicode_ci` |
| `edusphere_migration` | Flyway schema migration user | `SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, REFERENCES, DROP, LOCK TABLES` on `edusphere_db.*` and `edusphere_test_db.*` |
| `edusphere_app` | Spring Boot runtime JPA user | `SELECT, INSERT, UPDATE, DELETE` **only** on `edusphere_db.*` and `edusphere_test_db.*` |

---

## 3. Safe Initialization Procedure

1. Start **MySQL (MariaDB)** from the XAMPP Control Panel and confirm port `3306` is listening.
2. Copy `database/scripts/initialize-database.sql` to a temporary local scratch copy (outside Git) and replace `<REPLACE_WITH_STRONG_MIGRATION_PASSWORD>` and `<REPLACE_WITH_STRONG_APP_PASSWORD>` with strong local passwords.
3. Run the script using the XAMPP MySQL client or phpMyAdmin:
   ```powershell
   Get-Content path\to\local-init.sql | & "D:\softwares\xampp\mysql\bin\mysql.exe" -u root -h 127.0.0.1 -P 3306
   ```
4. Copy `.env.example` to `.env` in the workspace root and set `DB_PASSWORD` and `DB_MIGRATION_PASSWORD` to match.
5. Delete any temporary SQL file containing plaintext passwords.

---

## 4. Flyway Governance Rules

- Schema changes are managed exclusively by Flyway migrations in `backend/src/main/resources/db/migration/`.
- Hibernate runs strictly with `spring.jpa.hibernate.ddl-auto=validate`.
- `spring.flyway.clean-disabled=true` is permanently enabled so existing data can never be wiped accidentally.
- Never alter an already-applied migration (`V1`–`V4`); always add a new `V<N>__*.sql` script.

