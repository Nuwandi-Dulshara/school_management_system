-- =============================================================================
-- Flyway Migration V1: Create schools foundation table
-- Prepares root tenant/institution records for future multi-school isolation.
-- All timestamps are stored in UTC.
-- =============================================================================

CREATE TABLE schools (
    id BIGINT NOT NULL AUTO_INCREMENT,
    school_code VARCHAR(32) NOT NULL,
    school_name VARCHAR(200) NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT pk_schools PRIMARY KEY (id),
    CONSTRAINT uk_schools_school_code UNIQUE (school_code),
    CONSTRAINT chk_schools_status CHECK (status IN ('ACTIVE', 'INACTIVE', 'SUSPENDED', 'ARCHIVED'))
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_schools_status ON schools (status);

