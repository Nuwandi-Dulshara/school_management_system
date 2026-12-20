package com.edusphere.modules.audit.repository;

import com.edusphere.modules.audit.entity.AuditEvent;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AuditEventRepository extends JpaRepository<AuditEvent, Long> {

    List<AuditEvent> findByCorrelationIdOrderByCreatedAtAsc(String correlationId);
}

