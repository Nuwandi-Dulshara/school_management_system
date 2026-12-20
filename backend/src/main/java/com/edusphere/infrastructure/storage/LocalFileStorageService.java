package com.edusphere.infrastructure.storage;

import com.edusphere.common.exception.StorageException;
import com.edusphere.config.EduSphereProperties;
import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.Clock;
import java.time.Instant;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class LocalFileStorageService implements StorageService {

    private static final Logger log = LoggerFactory.getLogger(LocalFileStorageService.class);
    private static final Pattern SAFE_STORED_NAME = Pattern.compile("^[A-Za-z0-9_-]+\\.[A-Za-z0-9]{1,10}$");

    private final Path baseUploadsRoot;
    private final Path tempRoot;
    private final long maxFileSizeBytes;
    private final Set<String> allowedExtensions;
    private final Clock clock;

    public LocalFileStorageService(EduSphereProperties properties, Clock clock) {
        this.baseUploadsRoot = Paths.get(properties.storage().basePath()).toAbsolutePath().normalize();
        this.tempRoot = Paths.get(properties.storage().tempPath()).toAbsolutePath().normalize();
        this.maxFileSizeBytes = properties.storage().maxFileSizeBytes();
        this.allowedExtensions = properties.storage().allowedExtensions().stream()
                .map(ext -> ext.toLowerCase(Locale.ROOT).trim())
                .collect(Collectors.toUnmodifiableSet());
        this.clock = clock;
    }

    @PostConstruct
    public void initializeDirectories() {
        try {
            Files.createDirectories(baseUploadsRoot);
            Files.createDirectories(tempRoot);
            for (StorageCategory category : StorageCategory.values()) {
                Files.createDirectories(getCategoryRoot(category));
            }
            log.info("Initialized local file storage directories successfully");
        } catch (IOException ex) {
            throw new StorageException(
                    "Failed to initialize local file storage directories",
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    ex
            );
        }
    }

    @Override
    public StoredFileMetadata store(
            StorageCategory category,
            String originalFilename,
            InputStream content,
            long contentLength
    ) {
        if (category == null) {
            throw new StorageException("Storage category is required");
        }
        if (content == null) {
            throw new StorageException("File content stream is required");
        }
        if (contentLength <= 0) {
            throw new StorageException("File must not be empty");
        }
        if (contentLength > maxFileSizeBytes) {
            throw new StorageException("File exceeds maximum permitted size of " + maxFileSizeBytes + " bytes");
        }

        String sanitizedOriginal = sanitizeOriginalFilename(originalFilename);
        String extension = extractValidatedExtension(sanitizedOriginal);
        String uniqueStoredName = UUID.randomUUID() + "." + extension;
        Path targetPath = resolveSafePath(category, uniqueStoredName);

        try {
            long copied = Files.copy(content, targetPath, StandardCopyOption.REPLACE_EXISTING);
            if (copied > maxFileSizeBytes) {
                Files.deleteIfExists(targetPath);
                throw new StorageException("Streamed file exceeds maximum permitted size");
            }
            if (copied == 0) {
                Files.deleteIfExists(targetPath);
                throw new StorageException("File must not be empty");
            }
            return new StoredFileMetadata(
                    uniqueStoredName,
                    sanitizedOriginal,
                    category,
                    copied,
                    Instant.now(clock)
            );
        } catch (IOException ex) {
            throw new StorageException("Failed to store file safely", HttpStatus.INTERNAL_SERVER_ERROR, ex);
        }
    }

    @Override
    public Path resolveSafePath(StorageCategory category, String storedFilename) {
        if (category == null) {
            throw new StorageException("Storage category is required");
        }
        if (storedFilename == null || storedFilename.isBlank()) {
            throw new StorageException("Stored filename is required");
        }
        if (storedFilename.contains("..") || storedFilename.contains("/") || storedFilename.contains("\\")) {
            throw new StorageException("Invalid filename: path traversal characters are forbidden");
        }
        if (!SAFE_STORED_NAME.matcher(storedFilename).matches()) {
            throw new StorageException("Invalid stored filename format");
        }

        Path categoryRoot = getCategoryRoot(category);
        Path candidate = categoryRoot.resolve(storedFilename).normalize();
        if (!candidate.startsWith(categoryRoot)) {
            throw new StorageException("Resolved file path escapes storage root");
        }
        return candidate;
    }

    @Override
    public boolean deleteIfExists(StorageCategory category, String storedFilename) {
        Path target = resolveSafePath(category, storedFilename);
        try {
            return Files.deleteIfExists(target);
        } catch (IOException ex) {
            throw new StorageException("Failed to delete stored file", HttpStatus.INTERNAL_SERVER_ERROR, ex);
        }
    }

    @Override
    public boolean isHealthy() {
        return Files.isDirectory(baseUploadsRoot)
                && Files.isWritable(baseUploadsRoot)
                && Files.isDirectory(tempRoot)
                && Files.isWritable(tempRoot);
    }

    private Path getCategoryRoot(StorageCategory category) {
        if (category == StorageCategory.TEMP) {
            return tempRoot;
        }
        return baseUploadsRoot.resolve(category.getDirectoryName()).normalize();
    }

    private String sanitizeOriginalFilename(String originalFilename) {
        if (originalFilename == null || originalFilename.isBlank()) {
            throw new StorageException("Original filename is required");
        }
        if (originalFilename.contains("..")
                || originalFilename.contains("/")
                || originalFilename.contains("\\")
                || originalFilename.indexOf('\0') >= 0) {
            throw new StorageException("Invalid filename: path components are not permitted");
        }
        return originalFilename.trim();
    }

    private String extractValidatedExtension(String filename) {
        int dotIndex = filename.lastIndexOf('.');
        if (dotIndex <= 0 || dotIndex == filename.length() - 1) {
            throw new StorageException("File must have a valid extension");
        }
        String extension = filename.substring(dotIndex + 1).toLowerCase(Locale.ROOT);
        if (!allowedExtensions.contains(extension)) {
            throw new StorageException("File type '." + extension + "' is not allowed");
        }
        return extension;
    }
}

