package com.edusphere.infrastructure.monitoring;

import com.edusphere.infrastructure.storage.StorageService;
import org.springframework.boot.actuate.health.Health;
import org.springframework.boot.actuate.health.HealthIndicator;
import org.springframework.stereotype.Component;

@Component
public class StorageHealthIndicator implements HealthIndicator {

    private final StorageService storageService;

    public StorageHealthIndicator(StorageService storageService) {
        this.storageService = storageService;
    }

    @Override
    public Health health() {
        if (storageService.isHealthy()) {
            return Health.up().build();
        }
        return Health.down().withDetail("storage", "unavailable").build();
    }
}

