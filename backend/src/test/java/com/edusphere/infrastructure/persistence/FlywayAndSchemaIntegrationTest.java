package com.edusphere.infrastructure.persistence;

import static org.assertj.core.api.Assertions.assertThat;

import com.edusphere.modules.audit.entity.AuditEvent;
import com.edusphere.modules.audit.repository.AuditEventRepository;
import com.edusphere.modules.school.entity.School;
import com.edusphere.modules.school.entity.SchoolBranch;
import com.edusphere.modules.school.repository.SchoolBranchRepository;
import com.edusphere.modules.school.repository.SchoolRepository;
import com.edusphere.modules.system.entity.SystemSetting;
import com.edusphere.modules.system.repository.SystemSettingRepository;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class FlywayAndSchemaIntegrationTest {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private SchoolRepository schoolRepository;

    @Autowired
    private SchoolBranchRepository schoolBranchRepository;

    @Autowired
    private SystemSettingRepository systemSettingRepository;

    @Autowired
    private AuditEventRepository auditEventRepository;

    @Test
    void flywayAppliesAllPhase01FoundationMigrationsOnDedicatedTestDatabase() {
        String currentDb = jdbcTemplate.queryForObject("SELECT DATABASE()", String.class);
        assertThat(currentDb).isEqualTo("edusphere_test_db");

        Integer successfulMigrations = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM flyway_schema_history WHERE success = 1",
                Integer.class
        );
        assertThat(successfulMigrations).isGreaterThanOrEqualTo(4);

        List<String> versions = jdbcTemplate.queryForList(
                "SELECT version FROM flyway_schema_history WHERE success = 1 ORDER BY installed_rank",
                String.class
        );
        assertThat(versions).contains("1", "2", "3", "4");
    }

    @Test
    void foundationRepositoriesPersistAndRelateEntitiesCleanly() {
        School school = schoolRepository.saveAndFlush(
                new School("SCH-TEST-01", "Royal National Model College", RecordStatus.ACTIVE)
        );
        assertThat(school.getId()).isNotNull();
        assertThat(school.getCreatedAt()).isNotNull();
        assertThat(school.getUpdatedAt()).isNotNull();

        SchoolBranch branch = schoolBranchRepository.saveAndFlush(
                new SchoolBranch(school, "MAIN", "Colombo Main Campus", RecordStatus.ACTIVE)
        );
        assertThat(branch.getId()).isNotNull();
        assertThat(schoolBranchRepository.findBySchoolId(school.getId())).hasSize(1);

        SystemSetting setting = systemSettingRepository.saveAndFlush(
                new SystemSetting(school, "academic.grading.scale", "SL_STANDARD", "Default grading scheme")
        );
        assertThat(setting.getId()).isNotNull();
        assertThat(systemSettingRepository.findBySchoolIdAndSettingKey(school.getId(), "academic.grading.scale"))
                .isPresent();

        String cid = UUID.randomUUID().toString();
        AuditEvent event = auditEventRepository.saveAndFlush(
                new AuditEvent(school, "SYSTEM_BOOTSTRAP", "SCHOOL_CREATED", "SCHOOL", school.getSchoolCode(), cid)
        );
        assertThat(event.getId()).isNotNull();
        assertThat(auditEventRepository.findByCorrelationIdOrderByCreatedAtAsc(cid)).hasSize(1);
    }
}

