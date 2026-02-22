package com.example.booking.service;

import com.example.booking.dto.PaymentProcessRequest;
import com.example.booking.dto.PaymentResponse;

public interface PaymentService {
    PaymentResponse processPayment(String userId, PaymentProcessRequest request);
    PaymentResponse refundForBooking(String userId, String bookingId);
}

