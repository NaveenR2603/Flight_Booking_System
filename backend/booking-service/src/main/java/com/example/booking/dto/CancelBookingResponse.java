package com.example.booking.dto;

import com.example.booking.entity.BookingStatus;
import lombok.Builder;
import lombok.Value;

import java.time.Instant;

@Value
@Builder
public class CancelBookingResponse {
    String bookingId;
    String pnr;
    BookingStatus status;
    Instant cancelledAt;
    boolean refundProcessed;
    String refundPaymentId;
    double refundAmount;
}
