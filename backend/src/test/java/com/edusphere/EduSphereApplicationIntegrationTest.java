package com.edusphere;

import static org.assertj.core.api.Assertions.assertThat;

import com.edusphere.config.EduSphereProperties;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest
@ActiveProfiles("test")
class EduSphereApplicationIntegrationTest {

    @Autowired
    private EduSphereProperties properties;

    @Test
    void contextLoadsAndValidatesConfigurationProperties() {
        assertThat(properties).isNotNull();
        assertThat(properties.version()).isEqualTo("0.1.0");
        assertThat(properties.apiPrefix()).isEqualTo("/api/v1");
        assertThat(properties.regional().timezone()).isEqualTo("Asia/Colombo");
        assertThat(properties.regional().defaultCurrency()).isEqualTo("LKR");
        assertThat(properties.regional().supportedLanguages()).containsExactly("en", "si", "ta");
    }
}

