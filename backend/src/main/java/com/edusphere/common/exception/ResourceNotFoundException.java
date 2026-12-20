package com.edusphere.common.exception;

import org.springframework.http.HttpStatus;

public class ResourceNotFoundException extends ApplicationException {

    public ResourceNotFoundException(String message) {
        super(message, HttpStatus.NOT_FOUND, ErrorCode.RESOURCE_NOT_FOUND);
    }

    public ResourceNotFoundException(String resourceName, String identifier) {
        super(resourceName + " not found for identifier: " + identifier,
                HttpStatus.NOT_FOUND,
                ErrorCode.RESOURCE_NOT_FOUND);
    }
}

