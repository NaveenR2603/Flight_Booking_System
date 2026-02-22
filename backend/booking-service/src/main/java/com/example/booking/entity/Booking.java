package com.example.booking.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.UUID;

@Document(collection = "bookings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Booking {

    @Id
    private String id;

    @Indexed(unique = true)
    private String pnr;

    @Indexed
    private String userId;

    @Indexed
    private String flightId;

    private String seatId;

    private double amount;

    private BookingStatus status;

    private Instant createdAt;

    public static String newId() {
        return UUID.randomUUID().toString();
    }
}

