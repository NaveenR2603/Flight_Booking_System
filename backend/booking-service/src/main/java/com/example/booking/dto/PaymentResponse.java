package com.example.booking.dto;

import com.example.booking.entity.PaymentStatus;
import lombok.Builder;
import lombok.Value;

import java.time.Instant;

@Value
@Builder
public class PaymentResponse {
    String paymentId;
    String bookingId;
    double amount;
    String provider;
    String providerTxnId;
    PaymentStatus status;
    Instant createdAt;
}

