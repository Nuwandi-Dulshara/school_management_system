package com.edusphere.modules.system.repository;

import com.edusphere.modules.system.entity.SystemSetting;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SystemSettingRepository extends JpaRepository<SystemSetting, Long> {

    Optional<SystemSetting> findBySchoolIsNullAndSettingKey(String settingKey);

    Optional<SystemSetting> findBySchoolIdAndSettingKey(Long schoolId, String settingKey);
}

