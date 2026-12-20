package com.edusphere.modules.school.entity;

import com.edusphere.infrastructure.persistence.BaseAuditableEntity;
import com.edusphere.infrastructure.persistence.RecordStatus;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "schools")
public class School extends BaseAuditableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", nullable = false, updatable = false)
    private Long id;

    @Column(name = "school_code", nullable = false, unique = true, length = 32)
    private String schoolCode;

    @Column(name = "school_name", nullable = false, length = 200)
    private String schoolName;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 32)
    private RecordStatus status = RecordStatus.ACTIVE;

    protected School() {
    }

    public School(String schoolCode, String schoolName, RecordStatus status) {
        this.schoolCode = schoolCode;
        this.schoolName = schoolName;
        this.status = status != null ? status : RecordStatus.ACTIVE;
    }

    public Long getId() {
        return id;
    }

    public String getSchoolCode() {
        return schoolCode;
    }

    public void setSchoolCode(String schoolCode) {
        this.schoolCode = schoolCode;
    }

    public String getSchoolName() {
        return schoolName;
    }

    public void setSchoolName(String schoolName) {
        this.schoolName = schoolName;
    }

    public RecordStatus getStatus() {
        return status;
    }

    public void setStatus(RecordStatus status) {
        this.status = status;
    }
}

