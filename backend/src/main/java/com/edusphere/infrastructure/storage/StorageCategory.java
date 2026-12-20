package com.edusphere.infrastructure.storage;

public enum StorageCategory {
    IMAGES("images"),
    DOCUMENTS("documents"),
    TEMP("temp"),
    REPORTS("reports"),
    CERTIFICATES("certificates");

    private final String directoryName;

    StorageCategory(String directoryName) {
        this.directoryName = directoryName;
    }

    public String getDirectoryName() {
        return directoryName;
    }
}

