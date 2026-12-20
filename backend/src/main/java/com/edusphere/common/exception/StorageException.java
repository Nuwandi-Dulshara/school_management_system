package com.edusphere.common.exception;

import org.springframework.http.HttpStatus;

public class StorageException extends ApplicationException {

    public StorageException(String message) {
        super(message, HttpStatus.BAD_REQUEST, ErrorCode.STORAGE_ERROR);
    }

    public StorageException(String message, HttpStatus status, Throwable cause) {
        super(message, status, ErrorCode.STORAGE_ERROR, cause);
    }
}

