package com.edusphere.common.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.Instant;

@JsonInclude(JsonInclude.Include.ALWAYS)
@Schema(description = "Standard successful API response envelope")
public record ApiResponse<T>(
        @Schema(description = "Indicates whether the operation succeeded", example = "true")
        boolean success,

        @Schema(description = "Human-readable summary message", example = "Operation successful")
        String message,

        @Schema(description = "Response payload")
        T data,

        @Schema(description = "UTC ISO-8601 response timestamp", example = "2026-12-20T01:00:00Z")
        Instant timestamp
) {

    public static <T> ApiResponse<T> ok(String message, T data, Instant timestamp) {
        return new ApiResponse<>(true, message, data, timestamp);
    }

    public static <T> ApiResponse<T> ok(T data, Instant timestamp) {
        return new ApiResponse<>(true, "Operation successful", data, timestamp);
    }
}

