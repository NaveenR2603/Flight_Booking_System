package com.example.seat.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.UUID;

@Document(collection = "seats")
@CompoundIndex(
        name = "uk_seats_flight_seat",
        def = "{'flightId': 1, 'seatNumber': 1}",
        unique = true
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Seat {

    @Id
    private String id;

    private String flightId;

    private String seatNumber;

    private SeatClass seatClass;

    private boolean available;

    private Instant lockedUntil;

    private String lockedByUserId;

    public boolean isLocked() {
        return lockedUntil != null && lockedUntil.isAfter(Instant.now());
    }

    public static String newId() {
        return UUID.randomUUID().toString();
    }
}

