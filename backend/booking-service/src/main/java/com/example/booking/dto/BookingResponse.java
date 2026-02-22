package com.example.booking.dto;

import com.example.booking.entity.BookingStatus;
import lombok.Builder;
import lombok.Value;

import java.time.Instant;

@Value
@Builder
public class BookingResponse {
    String bookingId;
    String pnr;
    String userId;
    String flightId;
    String seatId;
    double amount;
    BookingStatus status;
    Instant createdAt;
}

