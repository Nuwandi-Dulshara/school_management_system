package com.edusphere.common.exception;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.not;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.edusphere.common.validation.SafeCode;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class GlobalExceptionHandlerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    record SamplePayload(
            @NotBlank(message = "name is required") String name,
            @NotBlank(message = "code is required") @SafeCode String code
    ) {}

    @TestConfiguration
    static class DiagnosticTestControllerConfig {

        @RestController
        @RequestMapping("/api/v1/test-diagnostics")
        static class DiagnosticTestController {

            @PostMapping("/validate")
            public String validateBody(@Valid @RequestBody SamplePayload payload) {
                return payload.code();
            }

            @GetMapping("/not-found")
            public String missingResource() {
                throw new ResourceNotFoundException("School", "SCH-999");
            }

            @GetMapping("/forbidden")
            public String forbiddenResource() {
                throw new AccessDeniedException("Insufficient privileges");
            }

            @GetMapping("/boom")
            public String unhandledCrash() {
                throw new IllegalStateException("Simulated sensitive internal SQL failure");
            }
        }
    }

    @Test
    void handlesBodyValidationFailuresWithFieldErrors() throws Exception {
        mockMvc.perform(post("/api/v1/test-diagnostics/validate")
                        .with(user("tester"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"\",\"code\":\"bad code!\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success", is(false)))
                .andExpect(jsonPath("$.errorCode", is("VALIDATION_ERROR")))
                .andExpect(jsonPath("$.errors", hasSize(2)))
                .andExpect(jsonPath("$.correlationId", notNullValue()));
    }

    @Test
    void handlesResourceNotFoundWith404Envelope() throws Exception {
        mockMvc.perform(get("/api/v1/test-diagnostics/not-found")
                        .with(user("tester")))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.success", is(false)))
                .andExpect(jsonPath("$.errorCode", is("RESOURCE_NOT_FOUND")))
                .andExpect(jsonPath("$.message", containsString("SCH-999")));
    }

    @Test
    void handlesAccessDeniedWith403Envelope() throws Exception {
        mockMvc.perform(get("/api/v1/test-diagnostics/forbidden")
                        .with(user("tester")))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.success", is(false)))
                .andExpect(jsonPath("$.errorCode", is("ACCESS_DENIED")));
    }

    @Test
    void sanitizesInternalServerErrorsAndNeverExposesStackTraceOrInternalMessage() throws Exception {
        mockMvc.perform(get("/api/v1/test-diagnostics/boom")
                        .with(user("tester")))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.success", is(false)))
                .andExpect(jsonPath("$.errorCode", is("INTERNAL_SERVER_ERROR")))
                .andExpect(content().string(not(containsString("IllegalStateException"))))
                .andExpect(content().string(not(containsString("Simulated sensitive internal SQL failure"))));
    }
}

