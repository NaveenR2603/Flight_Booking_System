package com.example.notification.service;

import com.example.notification.dto.*;

public interface NotificationService {

    NotificationResponse sendEmail(String userId, EmailRequest request);

    NotificationResponse sendSms(String userId, SmsRequest request);

    NotificationResponse sendAnnouncement(String userId, AnnouncementRequest request);
}
