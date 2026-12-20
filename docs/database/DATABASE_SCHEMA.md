# EduSphere ERP – Phase 01 Database Schema

Phase 01 establishes four normalized foundation tables prepared for future multi-school tenant isolation and immutable audit tracing. Future business domain tables will be added incrementally in their respective phases.

---

## 1. Entity Relationship Diagram

```mermaid
erDiagram
    schools ||--o{ school_branches : "has branches"
    schools ||--o{ system_settings : "scopes settings"
    schools ||--o{ audit_events : "scopes audit trail"

    schools {
        BIGINT id PK
        VARCHAR_32 school_code UK
        VARCHAR_200 school_name
        VARCHAR_32 status
        DATETIME_6 created_at
        DATETIME_6 updated_at
    }

    school_branches {
        BIGINT id PK
        BIGINT school_id FK
        VARCHAR_32 branch_code
        VARCHAR_200 branch_name
        VARCHAR_32 status
        DATETIME_6 created_at
        DATETIME_6 updated_at
    }

    system_settings {
        BIGINT id PK
        BIGINT school_id FK "Nullable for global settings"
        VARCHAR_120 setting_key
        TEXT setting_value
        VARCHAR_500 description
        DATETIME_6 created_at
        DATETIME_6 updated_at
    }

    audit_events {
        BIGINT id PK
        BIGINT school_id FK "Nullable for system-level events"
        VARCHAR_150 actor_identifier
        VARCHAR_100 action
        VARCHAR_100 resource_type
        VARCHAR_100 resource_identifier
        VARCHAR_64 correlation_id
        DATETIME_6 created_at
    }
```

---

## 2. Migration Catalog

| Version | Script | Table | Key Constraints & Indexes |
| :--- | :--- | :--- | :--- |
| `V1` | `V1__create_schools.sql` | `schools` | `pk_schools (id)`, `uk_schools_school_code (school_code)`, `chk_schools_status`, `idx_schools_status` |
| `V2` | `V2__create_school_branches.sql` | `school_branches` | `pk_school_branches (id)`, `uk_school_branches_school_code (school_id, branch_code)`, `fk_school_branches_school_id -> schools(id) RESTRICT`, `idx_school_branches_school_status` |
| `V3` | `V3__create_system_settings.sql` | `system_settings` | `pk_system_settings (id)`, `uk_system_settings_school_key (school_id, setting_key)`, `fk_system_settings_school_id -> schools(id) RESTRICT`, `idx_system_settings_setting_key` |
| `V4` | `V4__create_audit_events.sql` | `audit_events` | `pk_audit_events (id)`, `fk_audit_events_school_id -> schools(id) RESTRICT`, `idx_audit_events_school_created_at`, `idx_audit_events_correlation_id`, `idx_audit_events_resource` |

> **Note on Multi-School Isolation**: `school_id` foreign keys are built into foundation tables in Phase 01 to prepare the data model for multi-school tenancy. Runtime tenant authorization and RBAC enforcement are scheduled for **Phase 02**.

