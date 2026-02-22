package com.example.seat.dto;

import com.example.seat.entity.SeatClass;
import lombok.Builder;
import lombok.Value;

import java.time.Instant;

@Value
@Builder
public class SeatView {
    String id;
    String flightId;
    String seatNumber;
    SeatClass seatClass;
    boolean available;
    Instant lockedUntil;
    String lockedByUserId;
}

