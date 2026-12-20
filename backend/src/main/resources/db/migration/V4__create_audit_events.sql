-- =============================================================================
-- Flyway Migration V4: Create audit_events foundation table
-- Immutable audit trail supporting multi-school isolation and request correlation.
-- All timestamps are stored in UTC.
-- =============================================================================

CREATE TABLE audit_events (
    id BIGINT NOT NULL AUTO_INCREMENT,
    school_id BIGINT NULL,
    actor_identifier VARCHAR(150) NOT NULL,
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(100) NOT NULL,
    resource_identifier VARCHAR(100) NULL,
    correlation_id VARCHAR(64) NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT pk_audit_events PRIMARY KEY (id),
    CONSTRAINT fk_audit_events_school_id FOREIGN KEY (school_id)
        REFERENCES schools (id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_audit_events_school_created_at ON audit_events (school_id, created_at);
CREATE INDEX idx_audit_events_correlation_id ON audit_events (correlation_id);
CREATE INDEX idx_audit_events_resource ON audit_events (resource_type, resource_identifier);

