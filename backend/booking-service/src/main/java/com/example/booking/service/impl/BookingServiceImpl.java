package com.example.booking.service.impl;

import com.example.booking.dto.BookingCreateRequest;
import com.example.booking.dto.BookingResponse;
import com.example.booking.dto.CancelBookingResponse;
import com.example.booking.entity.Booking;
import com.example.booking.entity.BookingStatus;
import com.example.booking.entity.Payment;
import com.example.booking.entity.PaymentStatus;
import com.example.booking.exception.BadRequestException;
import com.example.booking.exception.ResourceNotFoundException;
import com.example.booking.repository.BookingRepository;
import com.example.booking.repository.PaymentRepository;
import com.example.booking.service.BookingService;
import com.example.booking.service.PaymentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Slf4j
@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;
    private final PaymentService paymentService;
    private final PnrGenerator pnrGenerator;

    @Override
    @Transactional
    public BookingResponse createBooking(String userId, BookingCreateRequest request) {
        String pnr = generateUniquePnr();

        // Mock pricing; in real systems call flight-service + fare engine
        double amount = 100.00;

        Booking booking = Booking.builder()
                .id(Booking.newId())
                .pnr(pnr)
                .userId(userId)
                .flightId(request.getFlightId())
                .seatId(request.getSeatId())
                .amount(amount)
                .status(BookingStatus.PENDING_PAYMENT)
                .createdAt(Instant.now())
                .build();

        booking = bookingRepository.save(booking);
        log.info("Created booking {} (PNR {}) for user {}", booking.getId(), booking.getPnr(), userId);
        return toResponse(booking);
    }

    @Override
    @Transactional(readOnly = true)
    public BookingResponse getBookingByPnr(String pnr) {
        Booking booking = bookingRepository.findByPnr(pnr)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        return toResponse(booking);
    }

    @Override
    @Transactional
    public CancelBookingResponse cancelBooking(String userId, String pnr) {
        Booking booking = bookingRepository.findByPnr(pnr)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (!booking.getUserId().equals(userId)) {
            throw new BadRequestException("You cannot cancel another user's booking");
        }

        if (booking.getStatus() == BookingStatus.CANCELLED) {
            return CancelBookingResponse.builder()
                    .bookingId(booking.getId())
                    .pnr(booking.getPnr())
                    .status(BookingStatus.CANCELLED)
                    .cancelledAt(booking.getCreatedAt())
                    .refundProcessed(false)
                    .refundAmount(0)
                    .build();
        }

        Instant cancelledAt = Instant.now();
        BookingStatus originalStatus = booking.getStatus();
        booking.setStatus(BookingStatus.CANCELLED);
        booking = bookingRepository.save(booking);

        boolean refundProcessed = false;
        String refundPaymentId = null;
        double refundAmount = 0;

        // Check if payment was made (CONFIRMED status means payment was successful)
        if (originalStatus == BookingStatus.CONFIRMED) {
            // Find the successful payment for this booking
            Payment successfulPayment = paymentRepository
                    .findFirstByBookingIdAndStatusOrderByCreatedAtDesc(
                            booking.getId(), PaymentStatus.SUCCESS)
                    .orElse(null);

            if (successfulPayment != null) {
                try {
                    // Process refund
                    var refundResponse = paymentService.refundForBooking(userId, booking.getId());
                    refundProcessed = true;
                    refundPaymentId = refundResponse.getPaymentId();
                    refundAmount = refundResponse.getAmount();
                    log.info("Refund processed {} for cancelled booking {} (PNR {})",
                            refundPaymentId, booking.getId(), booking.getPnr());
                } catch (Exception e) {
                    log.error("Failed to process refund for booking {}: {}", booking.getId(), e.getMessage());
                }
            }
        }

        log.info("Cancelled booking {} (PNR {}) for user {}, refund processed: {}",
                booking.getId(), booking.getPnr(), userId, refundProcessed);

        return CancelBookingResponse.builder()
                .bookingId(booking.getId())
                .pnr(booking.getPnr())
                .status(BookingStatus.CANCELLED)
                .cancelledAt(cancelledAt)
                .refundProcessed(refundProcessed)
                .refundPaymentId(refundPaymentId)
                .refundAmount(refundAmount)
                .build();
    }

    private String generateUniquePnr() {
        for (int i = 0; i < 10; i++) {
            String candidate = pnrGenerator.generate(8);
            if (bookingRepository.findByPnr(candidate).isEmpty()) {
                return candidate;
            }
        }
        throw new IllegalStateException("Failed to generate unique PNR");
    }

    private BookingResponse toResponse(Booking booking) {
        return BookingResponse.builder()
                .bookingId(booking.getId())
                .pnr(booking.getPnr())
                .userId(booking.getUserId())
                .flightId(booking.getFlightId())
                .seatId(booking.getSeatId())
                .amount(booking.getAmount())
                .status(booking.getStatus())
                .createdAt(booking.getCreatedAt())
                .build();
    }
}

