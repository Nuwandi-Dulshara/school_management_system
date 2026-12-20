-- =============================================================================
-- EduSphere ERP - Safe Database & Least-Privilege User Initialization Script
-- Target Engine : MariaDB 10.11+ (XAMPP) / MySQL 8.0+
-- Character Set : utf8mb4 / utf8mb4_unicode_ci
-- Storage Engine: InnoDB
--
-- IMPORTANT SECURITY & SAFETY NOTES:
-- 1. This script is strictly NON-DESTRUCTIVE. It never drops existing databases,
--    tables, or user records.
-- 2. Replace <REPLACE_WITH_STRONG_APP_PASSWORD> and
--    <REPLACE_WITH_STRONG_MIGRATION_PASSWORD> locally before executing, or pass
--    passwords securely when provisioning via your local administrator session.
-- 3. Do NOT commit real passwords into this file.
-- 4. Never use the XAMPP 'root' user as the Spring Boot application user.
-- =============================================================================

-- 1. Create primary development database safely
CREATE DATABASE IF NOT EXISTS `edusphere_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- 2. Create dedicated automated integration test database safely
CREATE DATABASE IF NOT EXISTS `edusphere_test_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- 3. Create dedicated Flyway Migration User (DDL + DML on EduSphere schemas only)
-- Required privileges:
--   CREATE, ALTER, INDEX, REFERENCES, DROP (for schema migration DDL)
--   SELECT, INSERT, UPDATE, DELETE (for flyway_schema_history and seed/data migrations)
--   LOCK TABLES (for Flyway metadata locking in MariaDB/MySQL)
CREATE USER IF NOT EXISTS 'edusphere_migration'@'localhost'
  IDENTIFIED BY '<REPLACE_WITH_STRONG_MIGRATION_PASSWORD>';
CREATE USER IF NOT EXISTS 'edusphere_migration'@'127.0.0.1'
  IDENTIFIED BY '<REPLACE_WITH_STRONG_MIGRATION_PASSWORD>';

GRANT SELECT, INSERT, UPDATE, DELETE,
      CREATE, ALTER, INDEX, REFERENCES, DROP, LOCK TABLES
  ON `edusphere_db`.* TO 'edusphere_migration'@'localhost';
GRANT SELECT, INSERT, UPDATE, DELETE,
      CREATE, ALTER, INDEX, REFERENCES, DROP, LOCK TABLES
  ON `edusphere_db`.* TO 'edusphere_migration'@'127.0.0.1';

GRANT SELECT, INSERT, UPDATE, DELETE,
      CREATE, ALTER, INDEX, REFERENCES, DROP, LOCK TABLES
  ON `edusphere_test_db`.* TO 'edusphere_migration'@'localhost';
GRANT SELECT, INSERT, UPDATE, DELETE,
      CREATE, ALTER, INDEX, REFERENCES, DROP, LOCK TABLES
  ON `edusphere_test_db`.* TO 'edusphere_migration'@'127.0.0.1';

-- 4. Create dedicated Application Runtime User (Least-privilege DML ONLY)
-- Required privileges:
--   SELECT, INSERT, UPDATE, DELETE only.
--   Cannot CREATE, ALTER, DROP, or TRUNCATE schema objects.
CREATE USER IF NOT EXISTS 'edusphere_app'@'localhost'
  IDENTIFIED BY '<REPLACE_WITH_STRONG_APP_PASSWORD>';
CREATE USER IF NOT EXISTS 'edusphere_app'@'127.0.0.1'
  IDENTIFIED BY '<REPLACE_WITH_STRONG_APP_PASSWORD>';

GRANT SELECT, INSERT, UPDATE, DELETE
  ON `edusphere_db`.* TO 'edusphere_app'@'localhost';
GRANT SELECT, INSERT, UPDATE, DELETE
  ON `edusphere_db`.* TO 'edusphere_app'@'127.0.0.1';

GRANT SELECT, INSERT, UPDATE, DELETE
  ON `edusphere_test_db`.* TO 'edusphere_app'@'localhost';
GRANT SELECT, INSERT, UPDATE, DELETE
  ON `edusphere_test_db`.* TO 'edusphere_app'@'127.0.0.1';

FLUSH PRIVILEGES;

