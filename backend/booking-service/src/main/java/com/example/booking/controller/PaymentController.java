package com.example.booking.controller;

import com.example.booking.dto.PaymentProcessRequest;
import com.example.booking.dto.PaymentResponse;
import com.example.booking.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/payment")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/process")
    public ResponseEntity<PaymentResponse> process(@Valid @RequestBody PaymentProcessRequest request,
                                                   Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(paymentService.processPayment(userId, request));
    }

    @PostMapping("/refund")
    public ResponseEntity<PaymentResponse> refund(@RequestParam("bookingId") String bookingId,
                                                  Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(paymentService.refundForBooking(userId, bookingId));
    }
}

