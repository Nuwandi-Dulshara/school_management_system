package com.edusphere.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@ConditionalOnProperty(name = "edusphere.security.swagger-enabled", havingValue = "true")
public class OpenApiConfig {

    @Bean
    public OpenAPI eduSphereOpenApi(EduSphereProperties properties) {
        return new OpenAPI()
                .info(new Info()
                        .title("EduSphere ERP REST API")
                        .version(properties.version())
                        .description("Enterprise School Management System (Modular Monolith) - Phase 01 Foundation API")
                        .contact(new Contact().name("EduSphere Engineering")));
    }
}

