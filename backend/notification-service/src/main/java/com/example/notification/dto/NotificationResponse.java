package com.example.notification.dto;

import com.example.notification.entity.NotificationType;
import lombok.Builder;
import lombok.Value;

import java.time.Instant;

@Value
@Builder
public class NotificationResponse {
    String id;
    NotificationType type;
    String recipient;
    String subject;
    String body;
    Instant createdAt;
    boolean sent;
}
