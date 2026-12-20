package com.edusphere.modules.system.controller;

import com.edusphere.common.response.ApiErrorResponse;
import com.edusphere.common.response.ApiResponse;
import com.edusphere.modules.system.dto.SystemStatusResponse;
import com.edusphere.modules.system.service.SystemStatusService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.constraints.Pattern;
import java.time.Clock;
import java.time.Instant;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Validated
@RestController
@RequestMapping("/api/v1/system")
@Tag(name = "System", description = "Public operational status and foundation diagnostics")
public class SystemStatusController {

    private final SystemStatusService systemStatusService;
    private final Clock clock;

    public SystemStatusController(SystemStatusService systemStatusService, Clock clock) {
        this.systemStatusService = systemStatusService;
        this.clock = clock;
    }

    @GetMapping(value = "/status", produces = MediaType.APPLICATION_JSON_VALUE)
    @Operation(
            summary = "Get application operational status",
            description = "Returns non-sensitive operational status for EduSphere ERP, including live database reachability verification."
    )
    @ApiResponses({
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "200",
                    description = "System is operational"
            ),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "400",
                    description = "Invalid request parameter",
                    content = @Content(schema = @Schema(implementation = ApiErrorResponse.class))
            ),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(
                    responseCode = "503",
                    description = "Service dependency unavailable",
                    content = @Content(schema = @Schema(implementation = ApiErrorResponse.class))
            )
    })
    public ResponseEntity<ApiResponse<SystemStatusResponse>> getStatus(
            @Parameter(description = "Optional client channel identifier (alphanumeric, 2-32 chars)")
            @RequestParam(name = "client", required = false)
            @Pattern(regexp = "^[A-Za-z0-9_-]{2,32}$", message = "client must contain 2-32 alphanumeric, hyphen, or underscore characters")
            String client
    ) {
        SystemStatusResponse payload = systemStatusService.getSystemStatus();
        return ResponseEntity.ok(ApiResponse.ok(payload, Instant.now(clock)));
    }
}

