-- =============================================================================
-- Flyway Migration V3: Create system_settings foundation table
-- Stores global (school_id IS NULL) and school-scoped configuration entries.
-- All timestamps are stored in UTC.
-- =============================================================================

CREATE TABLE system_settings (
    id BIGINT NOT NULL AUTO_INCREMENT,
    school_id BIGINT NULL,
    setting_key VARCHAR(120) NOT NULL,
    setting_value TEXT NOT NULL,
    description VARCHAR(500) NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT pk_system_settings PRIMARY KEY (id),
    CONSTRAINT uk_system_settings_school_key UNIQUE (school_id, setting_key),
    CONSTRAINT fk_system_settings_school_id FOREIGN KEY (school_id)
        REFERENCES schools (id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_system_settings_setting_key ON system_settings (setting_key);

