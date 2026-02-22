package com.example.booking.service.impl;

import com.example.booking.dto.PaymentProcessRequest;
import com.example.booking.dto.PaymentResponse;
import com.example.booking.entity.BookingStatus;
import com.example.booking.entity.Payment;
import com.example.booking.entity.PaymentStatus;
import com.example.booking.exception.BadRequestException;
import com.example.booking.exception.ResourceNotFoundException;
import com.example.booking.repository.BookingRepository;
import com.example.booking.repository.PaymentRepository;
import com.example.booking.service.PaymentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;

    @Override
    @Transactional
    public PaymentResponse processPayment(String userId, PaymentProcessRequest request) {
        var booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (!booking.getUserId().equals(userId)) {
            throw new BadRequestException("You cannot pay for another user's booking");
        }
        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new BadRequestException("Cannot pay for a cancelled booking");
        }

        double amount = request.getAmount() > 0 ? request.getAmount() : booking.getAmount();

        Payment payment = Payment.builder()
                .id(Payment.newId())
                .bookingId(booking.getId())
                .amount(amount)
                .provider(request.getProvider() == null ? "MOCK" : request.getProvider())
                .providerTxnId("MOCK-" + UUID.randomUUID())
                .status(PaymentStatus.SUCCESS)
                .createdAt(Instant.now())
                .build();
        payment = paymentRepository.save(payment);

        booking.setStatus(BookingStatus.CONFIRMED);
        bookingRepository.save(booking);

        log.info("Payment success {} for booking {}", payment.getId(), booking.getId());
        return toResponse(payment);
    }

    @Override
    @Transactional
    public PaymentResponse refundForBooking(String userId, String bookingId) {
        var booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (!booking.getUserId().equals(userId)) {
            throw new BadRequestException("You cannot refund another user's booking");
        }

        Payment refund = Payment.builder()
                .id(Payment.newId())
                .bookingId(booking.getId())
                .amount(booking.getAmount())
                .provider("MOCK")
                .providerTxnId("REF-" + UUID.randomUUID())
                .status(PaymentStatus.REFUNDED)
                .createdAt(Instant.now())
                .build();
        refund = paymentRepository.save(refund);
        log.info("Refund created {} for booking {}", refund.getId(), booking.getId());
        return toResponse(refund);
    }

    private PaymentResponse toResponse(Payment payment) {
        return PaymentResponse.builder()
                .paymentId(payment.getId())
                .bookingId(payment.getBookingId())
                .amount(payment.getAmount())
                .provider(payment.getProvider())
                .providerTxnId(payment.getProviderTxnId())
                .status(payment.getStatus())
                .createdAt(payment.getCreatedAt())
                .build();
    }
}

