package com.example.notification.exception;

import lombok.Builder;
import lombok.Value;

import java.time.Instant;
import java.util.List;

@Value
@Builder
public class ApiErrorResponse {
    Instant timestamp;
    int status;
    String error;
    String message;
    String path;
    List<FieldViolation> violations;

    @Value
    @Builder
    public static class FieldViolation {
        String field;
        String message;
    }
}
