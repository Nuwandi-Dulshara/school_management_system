package com.edusphere.infrastructure.storage;

import java.io.InputStream;
import java.nio.file.Path;

public interface StorageService {

    StoredFileMetadata store(
            StorageCategory category,
            String originalFilename,
            InputStream content,
            long contentLength
    );

    Path resolveSafePath(StorageCategory category, String storedFilename);

    boolean deleteIfExists(StorageCategory category, String storedFilename);

    boolean isHealthy();
}

