package com.example.notification.service.impl;

import com.example.notification.dto.*;
import com.example.notification.entity.Notification;
import com.example.notification.entity.NotificationType;
import com.example.notification.repository.NotificationRepository;
import com.example.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Slf4j
@Service
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

    private static final String ANNOUNCEMENT_RECIPIENT = "ALL";

    private final NotificationRepository notificationRepository;

    @Override
    @Transactional
    public NotificationResponse sendEmail(String userId, EmailRequest request) {
        log.info("[MOCK SMTP] Sending email to {} subject: {}", request.getTo(), request.getSubject());

        Notification notification = Notification.builder()
                .id(Notification.newId())
                .type(NotificationType.EMAIL)
                .recipient(request.getTo())
                .subject(request.getSubject())
                .body(request.getBody())
                .createdAt(Instant.now())
                .createdBy(userId)
                .sent(true)
                .build();

        notification = notificationRepository.save(notification);
        return toResponse(notification);
    }

    @Override
    @Transactional
    public NotificationResponse sendSms(String userId, SmsRequest request) {
        log.info("[MOCK SMS API] Sending SMS to {} body: {}", request.getTo(), request.getBody());

        Notification notification = Notification.builder()
                .id(Notification.newId())
                .type(NotificationType.SMS)
                .recipient(request.getTo())
                .subject(null)
                .body(request.getBody())
                .createdAt(Instant.now())
                .createdBy(userId)
                .sent(true)
                .build();

        notification = notificationRepository.save(notification);
        return toResponse(notification);
    }

    @Override
    @Transactional
    public NotificationResponse sendAnnouncement(String userId, AnnouncementRequest request) {
        log.info("[TRAVEL ADVISORY] System-wide announcement: {}", request.getMessage());

        Notification notification = Notification.builder()
                .id(Notification.newId())
                .type(NotificationType.ANNOUNCEMENT)
                .recipient(ANNOUNCEMENT_RECIPIENT)
                .subject("Travel Advisory")
                .body(request.getMessage())
                .createdAt(Instant.now())
                .createdBy(userId)
                .sent(true)
                .build();

        notification = notificationRepository.save(notification);
        return toResponse(notification);
    }

    private NotificationResponse toResponse(Notification n) {
        return NotificationResponse.builder()
                .id(n.getId())
                .type(n.getType())
                .recipient(n.getRecipient())
                .subject(n.getSubject())
                .body(n.getBody())
                .createdAt(n.getCreatedAt())
                .sent(n.isSent())
                .build();
    }
}
