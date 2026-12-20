package com.edusphere.common.exception;

import com.edusphere.common.dto.FieldErrorDetail;
import com.edusphere.common.response.ApiErrorResponse;
import com.edusphere.common.util.CorrelationIdUtils;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import java.time.Clock;
import java.time.Instant;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.validation.BindException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.HandlerMethodValidationException;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.servlet.NoHandlerFoundException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    private final Clock clock;

    public GlobalExceptionHandler(Clock clock) {
        this.clock = clock;
    }

    @ExceptionHandler(ApplicationException.class)
    public ResponseEntity<ApiErrorResponse> handleApplicationException(
            ApplicationException ex,
            HttpServletRequest request
    ) {
        String correlationId = CorrelationIdUtils.getCurrent(request);
        log.warn("Application exception [code={}, status={}, path={}]: {}",
                ex.getErrorCode(), ex.getStatus().value(), request.getRequestURI(), ex.getMessage());

        return buildResponse(ex.getStatus(), ex.getMessage(), ex.getErrorCode(), List.of(), correlationId);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiErrorResponse> handleMethodArgumentNotValid(
            MethodArgumentNotValidException ex,
            HttpServletRequest request
    ) {
        String correlationId = CorrelationIdUtils.getCurrent(request);
        List<FieldErrorDetail> details = ex.getBindingResult().getFieldErrors().stream()
                .map(err -> new FieldErrorDetail(err.getField(), err.getDefaultMessage()))
                .toList();

        return buildResponse(
                HttpStatus.BAD_REQUEST,
                "Request validation failed",
                ErrorCode.VALIDATION_ERROR,
                details,
                correlationId
        );
    }

    @ExceptionHandler(HandlerMethodValidationException.class)
    public ResponseEntity<ApiErrorResponse> handleHandlerMethodValidation(
            HandlerMethodValidationException ex,
            HttpServletRequest request
    ) {
        String correlationId = CorrelationIdUtils.getCurrent(request);
        List<FieldErrorDetail> details = ex.getParameterValidationResults().stream()
                .flatMap(result -> {
                    String paramName = result.getMethodParameter().getParameterName() != null
                            ? result.getMethodParameter().getParameterName()
                            : "parameter";
                    return result.getResolvableErrors().stream()
                            .map(err -> new FieldErrorDetail(paramName, err.getDefaultMessage()));
                })
                .toList();

        return buildResponse(
                HttpStatus.BAD_REQUEST,
                "Request validation failed",
                ErrorCode.VALIDATION_ERROR,
                details,
                correlationId
        );
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ApiErrorResponse> handleConstraintViolation(
            ConstraintViolationException ex,
            HttpServletRequest request
    ) {
        String correlationId = CorrelationIdUtils.getCurrent(request);
        List<FieldErrorDetail> details = ex.getConstraintViolations().stream()
                .map(v -> new FieldErrorDetail(v.getPropertyPath().toString(), v.getMessage()))
                .toList();

        return buildResponse(
                HttpStatus.BAD_REQUEST,
                "Request validation failed",
                ErrorCode.VALIDATION_ERROR,
                details,
                correlationId
        );
    }

    @ExceptionHandler({
            BindException.class,
            MissingServletRequestParameterException.class,
            MethodArgumentTypeMismatchException.class,
            HttpMessageNotReadableException.class
    })
    public ResponseEntity<ApiErrorResponse> handleMalformedRequest(
            Exception ex,
            HttpServletRequest request
    ) {
        String correlationId = CorrelationIdUtils.getCurrent(request);
        log.debug("Malformed request on {}: {}", request.getRequestURI(), ex.getClass().getSimpleName());

        return buildResponse(
                HttpStatus.BAD_REQUEST,
                "Malformed request payload or parameters",
                ErrorCode.MALFORMED_REQUEST,
                List.of(),
                correlationId
        );
    }

    @ExceptionHandler({NoResourceFoundException.class, NoHandlerFoundException.class})
    public ResponseEntity<ApiErrorResponse> handleNotFound(
            Exception ex,
            HttpServletRequest request
    ) {
        String correlationId = CorrelationIdUtils.getCurrent(request);
        return buildResponse(
                HttpStatus.NOT_FOUND,
                "Requested resource was not found",
                ErrorCode.RESOURCE_NOT_FOUND,
                List.of(),
                correlationId
        );
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<ApiErrorResponse> handleMethodNotSupported(
            HttpRequestMethodNotSupportedException ex,
            HttpServletRequest request
    ) {
        String correlationId = CorrelationIdUtils.getCurrent(request);
        return buildResponse(
                HttpStatus.METHOD_NOT_ALLOWED,
                "HTTP method is not supported for this endpoint",
                ErrorCode.METHOD_NOT_ALLOWED,
                List.of(),
                correlationId
        );
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ApiErrorResponse> handleAccessDenied(
            AccessDeniedException ex,
            HttpServletRequest request
    ) {
        String correlationId = CorrelationIdUtils.getCurrent(request);
        return buildResponse(
                HttpStatus.FORBIDDEN,
                "Access denied",
                ErrorCode.ACCESS_DENIED,
                List.of(),
                correlationId
        );
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<ApiErrorResponse> handleAuthenticationException(
            AuthenticationException ex,
            HttpServletRequest request
    ) {
        String correlationId = CorrelationIdUtils.getCurrent(request);
        return buildResponse(
                HttpStatus.UNAUTHORIZED,
                "Authentication is required to access this resource",
                ErrorCode.UNAUTHORIZED,
                List.of(),
                correlationId
        );
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiErrorResponse> handleUnhandledException(
            Exception ex,
            HttpServletRequest request
    ) {
        String correlationId = CorrelationIdUtils.getCurrent(request);
        log.error("Unhandled internal error on {} [method={}]",
                request.getRequestURI(), request.getMethod(), ex);

        return buildResponse(
                HttpStatus.INTERNAL_SERVER_ERROR,
                "An unexpected error occurred. Please reference the correlation ID if contacting support.",
                ErrorCode.INTERNAL_SERVER_ERROR,
                List.of(),
                correlationId
        );
    }

    private ResponseEntity<ApiErrorResponse> buildResponse(
            HttpStatus status,
            String message,
            ErrorCode errorCode,
            List<FieldErrorDetail> errors,
            String correlationId
    ) {
        ApiErrorResponse body = ApiErrorResponse.of(
                message,
                errorCode.name(),
                errors,
                correlationId,
                Instant.now(clock)
        );
        return ResponseEntity.status(status).body(body);
    }
}

