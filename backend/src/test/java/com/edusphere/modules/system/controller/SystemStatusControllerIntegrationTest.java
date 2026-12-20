package com.edusphere.modules.system.controller;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.empty;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.not;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.edusphere.common.util.CorrelationIdUtils;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class SystemStatusControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void getStatusReturnsStandardResponseAndEchoesSafeCorrelationId() throws Exception {
        mockMvc.perform(get("/api/v1/system/status")
                        .header(CorrelationIdUtils.HEADER_NAME, "phase01-status-check-001")
                        .param("client", "web_frontend"))
                .andExpect(status().isOk())
                .andExpect(header().string(CorrelationIdUtils.HEADER_NAME, "phase01-status-check-001"))
                .andExpect(jsonPath("$.success", is(true)))
                .andExpect(jsonPath("$.message", is("Operation successful")))
                .andExpect(jsonPath("$.data.applicationName", is("EduSphere")))
                .andExpect(jsonPath("$.data.version", is("0.1.0")))
                .andExpect(jsonPath("$.data.status", is("UP")))
                .andExpect(jsonPath("$.data.timestamp", notNullValue()))
                .andExpect(jsonPath("$.timestamp", notNullValue()))
                .andExpect(jsonPath("$.data.dbPassword").doesNotExist())
                .andExpect(jsonPath("$.data.datasource").doesNotExist());
    }

    @Test
    void getStatusRejectsInvalidClientQueryParamWithValidationErrorEnvelope() throws Exception {
        mockMvc.perform(get("/api/v1/system/status")
                        .param("client", "invalid client$$$"))
                .andExpect(status().isBadRequest())
                .andExpect(header().exists(CorrelationIdUtils.HEADER_NAME))
                .andExpect(jsonPath("$.success", is(false)))
                .andExpect(jsonPath("$.errorCode", is("VALIDATION_ERROR")))
                .andExpect(jsonPath("$.errors", not(empty())))
                .andExpect(jsonPath("$.correlationId", notNullValue()))
                .andExpect(jsonPath("$.timestamp", notNullValue()));
    }

    @Test
    void unsafeCorrelationIdHeaderIsReplacedWithSafeUuid() throws Exception {
        mockMvc.perform(get("/api/v1/system/status")
                        .header(CorrelationIdUtils.HEADER_NAME, "bad\r\ninjection<script>"))
                .andExpect(status().isOk())
                .andExpect(header().string(CorrelationIdUtils.HEADER_NAME, not(containsString("script"))));
    }
}

