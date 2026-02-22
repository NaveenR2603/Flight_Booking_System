package com.example.notification.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.UUID;

@Document(collection = "notifications")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {

    @Id
    private String id;

    @Indexed
    private NotificationType type;

    private String recipient;  // email address or phone number

    private String subject;   // for email

    private String body;

    @Indexed
    private Instant createdAt;

    private String createdBy; // userId for audit

    private boolean sent;     // mock: always true after "sending"

    public static String newId() {
        return UUID.randomUUID().toString();
    }
}
