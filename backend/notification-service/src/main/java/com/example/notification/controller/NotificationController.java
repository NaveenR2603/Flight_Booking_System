package com.example.notification.controller;

import com.example.notification.dto.*;
import com.example.notification.service.NotificationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/notify")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    private boolean isAdmin(String rolesHeader) {
        return rolesHeader != null && rolesHeader.contains("ADMIN");
    }

    @PostMapping("/email")
    public ResponseEntity<NotificationResponse> sendEmail(@Valid @RequestBody EmailRequest request,
                                                          Authentication authentication) {
        String userId = authentication != null ? (String) authentication.getPrincipal() : "system";
        return ResponseEntity.ok(notificationService.sendEmail(userId, request));
    }

    @PostMapping("/sms")
    public ResponseEntity<NotificationResponse> sendSms(@Valid @RequestBody SmsRequest request,
                                                        Authentication authentication) {
        String userId = authentication != null ? (String) authentication.getPrincipal() : "system";
        return ResponseEntity.ok(notificationService.sendSms(userId, request));
    }

    @PostMapping("/announcement")
    public ResponseEntity<NotificationResponse> sendAnnouncement(@Valid @RequestBody AnnouncementRequest request,
                                                                 @RequestHeader(value = "X-User-Roles", required = false) String roles,
                                                                 Authentication authentication) {
        if (!isAdmin(roles)) {
            return ResponseEntity.status(403).build();
        }
        String userId = authentication != null ? (String) authentication.getPrincipal() : "admin";
        return ResponseEntity.ok(notificationService.sendAnnouncement(userId, request));
    }
}
