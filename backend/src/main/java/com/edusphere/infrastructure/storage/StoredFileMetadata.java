package com.edusphere.infrastructure.storage;

import java.time.Instant;

public record StoredFileMetadata(
        String storedFileName,
        String originalFileName,
        StorageCategory category,
        long sizeBytes,
        Instant storedAt
) {}

