-- =============================================================================
-- Flyway Migration V2: Create school_branches foundation table
-- Associates campus/branch units with a parent school record.
-- All timestamps are stored in UTC.
-- =============================================================================

CREATE TABLE school_branches (
    id BIGINT NOT NULL AUTO_INCREMENT,
    school_id BIGINT NOT NULL,
    branch_code VARCHAR(32) NOT NULL,
    branch_name VARCHAR(200) NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT pk_school_branches PRIMARY KEY (id),
    CONSTRAINT uk_school_branches_school_code UNIQUE (school_id, branch_code),
    CONSTRAINT fk_school_branches_school_id FOREIGN KEY (school_id)
        REFERENCES schools (id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT,
    CONSTRAINT chk_school_branches_status CHECK (status IN ('ACTIVE', 'INACTIVE', 'SUSPENDED', 'ARCHIVED'))
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_school_branches_school_status ON school_branches (school_id, status);

