package com.edusphere.common.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Individual field or constraint error detail")
public record FieldErrorDetail(
        @Schema(description = "Field or parameter name", example = "schoolCode")
        String field,

        @Schema(description = "Validation error message", example = "must not be blank")
        String message
) {}

