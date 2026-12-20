package com.edusphere.modules.system.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.Instant;

@Schema(description = "Public system operational status payload")
public record SystemStatusResponse(
        @Schema(description = "Application name", example = "EduSphere")
        String applicationName,

        @Schema(description = "Application release version", example = "0.1.0")
        String version,

        @Schema(description = "Current operational status", example = "UP")
        String status,

        @Schema(description = "UTC ISO-8601 server timestamp", example = "2026-12-20T01:00:00Z")
        Instant timestamp
) {}

