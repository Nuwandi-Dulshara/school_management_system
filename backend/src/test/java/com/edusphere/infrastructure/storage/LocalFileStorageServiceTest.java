package com.edusphere.infrastructure.storage;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.edusphere.common.exception.StorageException;
import com.edusphere.config.EduSphereProperties;
import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class LocalFileStorageServiceTest {

    @TempDir
    Path tempDir;

    private LocalFileStorageService storageService;

    @BeforeEach
    void setUp() {
        EduSphereProperties props = new EduSphereProperties(
                "0.1.0",
                "/api/v1",
                new EduSphereProperties.Regional("Asia/Colombo", "en", "LKR", "DD/MM/YYYY", List.of("en", "si", "ta")),
                new EduSphereProperties.Cors(List.of("http://localhost:5173")),
                new EduSphereProperties.Storage(
                        tempDir.resolve("uploads").toString(),
                        tempDir.resolve("temp").toString(),
                        1024L,
                        List.of("pdf", "png", "jpg")
                ),
                new EduSphereProperties.Mail("localhost", 1025),
                new EduSphereProperties.Security(true)
        );
        Clock fixedClock = Clock.fixed(Instant.parse("2026-12-20T01:00:00Z"), ZoneOffset.UTC);
        storageService = new LocalFileStorageService(props, fixedClock);
        storageService.initializeDirectories();
    }

    @Test
    void initializesAllCategoryDirectoriesAndStoresAllowedFilesWithUniqueUuidName() throws Exception {
        assertThat(storageService.isHealthy()).isTrue();
        byte[] pdfBytes = "%PDF-1.7 sample document".getBytes(StandardCharsets.UTF_8);

        StoredFileMetadata metadata = storageService.store(
                StorageCategory.DOCUMENTS,
                "admission-circular.pdf",
                new ByteArrayInputStream(pdfBytes),
                pdfBytes.length
        );

        assertThat(metadata.originalFileName()).isEqualTo("admission-circular.pdf");
        assertThat(metadata.storedFileName()).endsWith(".pdf").isNotEqualTo("admission-circular.pdf");
        assertThat(metadata.sizeBytes()).isEqualTo(pdfBytes.length);

        Path resolved = storageService.resolveSafePath(StorageCategory.DOCUMENTS, metadata.storedFileName());
        assertThat(Files.exists(resolved)).isTrue();
        assertThat(storageService.deleteIfExists(StorageCategory.DOCUMENTS, metadata.storedFileName())).isTrue();
    }

    @Test
    void blocksPathTraversalInOriginalAndStoredFilenames() {
        byte[] bytes = "content".getBytes(StandardCharsets.UTF_8);

        assertThatThrownBy(() -> storageService.store(
                StorageCategory.IMAGES,
                "../malicious.png",
                new ByteArrayInputStream(bytes),
                bytes.length
        )).isInstanceOf(StorageException.class)
                .hasMessageContaining("path");

        assertThatThrownBy(() -> storageService.resolveSafePath(StorageCategory.IMAGES, "../../etc/passwd"))
                .isInstanceOf(StorageException.class);
    }

    @Test
    void rejectsDisallowedFileTypesAndOversizedPayloads() {
        byte[] payload = "MZ executable payload".getBytes(StandardCharsets.UTF_8);
        assertThatThrownBy(() -> storageService.store(
                StorageCategory.DOCUMENTS,
                "script.exe",
                new ByteArrayInputStream(payload),
                payload.length
        )).isInstanceOf(StorageException.class)
                .hasMessageContaining("not allowed");

        byte[] oversized = new byte[2048];
        assertThatThrownBy(() -> storageService.store(
                StorageCategory.DOCUMENTS,
                "large.pdf",
                new ByteArrayInputStream(oversized),
                oversized.length
        )).isInstanceOf(StorageException.class)
                .hasMessageContaining("maximum permitted size");
    }
}

