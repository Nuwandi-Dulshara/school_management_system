package com.edusphere.modules.school.repository;

import com.edusphere.modules.school.entity.SchoolBranch;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SchoolBranchRepository extends JpaRepository<SchoolBranch, Long> {

    List<SchoolBranch> findBySchoolId(Long schoolId);

    Optional<SchoolBranch> findBySchoolIdAndBranchCode(Long schoolId, String branchCode);
}

