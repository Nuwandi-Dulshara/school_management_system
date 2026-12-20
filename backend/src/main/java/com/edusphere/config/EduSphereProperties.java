package com.edusphere.config;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties(prefix = "edusphere")
public record EduSphereProperties(
        @NotBlank String version,
        @NotBlank String apiPrefix,
        @NotNull @Valid Regional regional,
        @NotNull @Valid Cors cors,
        @NotNull @Valid Storage storage,
        @NotNull @Valid Mail mail,
        @NotNull @Valid Security security
) {

    public record Regional(
            @NotBlank String timezone,
            @NotBlank String defaultLanguage,
            @NotBlank String defaultCurrency,
            @NotBlank String displayDateFormat,
            @NotEmpty List<String> supportedLanguages
    ) {}

    public record Cors(
            @NotEmpty List<String> allowedOrigins
    ) {}

    public record Storage(
            @NotBlank String basePath,
            @NotBlank String tempPath,
            @Min(1024) long maxFileSizeBytes,
            @NotEmpty List<String> allowedExtensions
    ) {}

    public record Mail(
            @NotBlank String host,
            @Min(1) int port
    ) {}

    public record Security(
            boolean swaggerEnabled
    ) {}
}

