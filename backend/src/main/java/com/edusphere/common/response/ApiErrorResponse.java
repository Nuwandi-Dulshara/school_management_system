package com.edusphere.common.response;

import com.edusphere.common.dto.FieldErrorDetail;
import com.fasterxml.jackson.annotation.JsonInclude;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.Instant;
import java.util.List;

@JsonInclude(JsonInclude.Include.ALWAYS)
@Schema(description = "Standard error API response envelope")
public record ApiErrorResponse(
        @Schema(description = "Always false for error responses", example = "false")
        boolean success,

        @Schema(description = "High-level error summary", example = "Request failed")
        String message,

        @Schema(description = "Machine-readable error classification code", example = "VALIDATION_ERROR")
        String errorCode,

        @Schema(description = "Detailed validation or domain error items")
        List<FieldErrorDetail> errors,

        @Schema(description = "Request correlation identifier for support and log tracing", example = "7f8c2a1e-4b3d-4e5f-9a1b-2c3d4e5f6a7b")
        String correlationId,

        @Schema(description = "UTC ISO-8601 response timestamp", example = "2026-12-20T01:00:00Z")
        Instant timestamp
) {

    public static ApiErrorResponse of(
            String message,
            String errorCode,
            List<FieldErrorDetail> errors,
            String correlationId,
            Instant timestamp
    ) {
        return new ApiErrorResponse(
                false,
                message,
                errorCode,
                errors == null ? List.of() : List.copyOf(errors),
                correlationId,
                timestamp
        );
    }
}

