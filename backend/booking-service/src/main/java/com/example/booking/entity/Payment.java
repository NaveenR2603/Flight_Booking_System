package com.example.booking.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.UUID;

@Document(collection = "payments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Payment {

    @Id
    private String id;

    @Indexed
    private String bookingId;

    private double amount;

    private String provider; // MOCK

    private String providerTxnId;

    private PaymentStatus status;

    private Instant createdAt;

    public static String newId() {
        return UUID.randomUUID().toString();
    }
}

