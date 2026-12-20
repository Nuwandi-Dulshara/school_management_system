package com.edusphere.modules.system.service;

import com.edusphere.common.exception.ApplicationException;
import com.edusphere.common.exception.ErrorCode;
import com.edusphere.config.EduSphereProperties;
import com.edusphere.modules.system.dto.SystemStatusResponse;
import java.time.Clock;
import java.time.Instant;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

@Service
public class SystemStatusServiceImpl implements SystemStatusService {

    private static final Logger log = LoggerFactory.getLogger(SystemStatusServiceImpl.class);

    private final String applicationName;
    private final EduSphereProperties properties;
    private final JdbcTemplate jdbcTemplate;
    private final Clock clock;

    public SystemStatusServiceImpl(
            @Value("${spring.application.name:EduSphere}") String applicationName,
            EduSphereProperties properties,
            JdbcTemplate jdbcTemplate,
            Clock clock
    ) {
        this.applicationName = applicationName;
        this.properties = properties;
        this.jdbcTemplate = jdbcTemplate;
        this.clock = clock;
    }

    @Override
    public SystemStatusResponse getSystemStatus() {
        verifyDatabaseConnectivity();
        return new SystemStatusResponse(
                applicationName,
                properties.version(),
                "UP",
                Instant.now(clock)
        );
    }

    private void verifyDatabaseConnectivity() {
        try {
            Integer ping = jdbcTemplate.queryForObject("SELECT 1", Integer.class);
            if (ping == null || ping != 1) {
                throw new ApplicationException(
                        "Service is temporarily unavailable",
                        HttpStatus.SERVICE_UNAVAILABLE,
                        ErrorCode.SERVICE_UNAVAILABLE
                );
            }
        } catch (DataAccessException ex) {
            log.error("Database connectivity probe failed during system status check", ex);
            throw new ApplicationException(
                    "Service is temporarily unavailable",
                    HttpStatus.SERVICE_UNAVAILABLE,
                    ErrorCode.SERVICE_UNAVAILABLE,
                    ex
            );
        }
    }
}

