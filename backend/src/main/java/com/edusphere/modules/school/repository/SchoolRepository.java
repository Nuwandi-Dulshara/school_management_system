package com.edusphere.modules.school.repository;

import com.edusphere.modules.school.entity.School;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SchoolRepository extends JpaRepository<School, Long> {

    Optional<School> findBySchoolCode(String schoolCode);

    boolean existsBySchoolCode(String schoolCode);
}

