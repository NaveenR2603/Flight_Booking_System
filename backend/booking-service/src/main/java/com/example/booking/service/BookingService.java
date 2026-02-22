package com.example.booking.service;

import com.example.booking.dto.BookingCreateRequest;
import com.example.booking.dto.BookingResponse;
import com.example.booking.dto.CancelBookingResponse;

public interface BookingService {
    BookingResponse createBooking(String userId, BookingCreateRequest request);
    BookingResponse getBookingByPnr(String pnr);
    CancelBookingResponse cancelBooking(String userId, String pnr);
}

