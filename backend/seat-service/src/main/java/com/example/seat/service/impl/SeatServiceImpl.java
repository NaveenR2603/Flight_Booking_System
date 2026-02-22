package com.example.seat.service.impl;

import com.example.seat.dto.*;
import com.example.seat.entity.Seat;
import com.example.seat.exception.BadRequestException;
import com.example.seat.exception.ResourceNotFoundException;
import com.example.seat.repository.SeatRepository;
import com.example.seat.service.SeatService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class SeatServiceImpl implements SeatService {

    private static final Duration LOCK_DURATION = Duration.ofMinutes(5);

    private final SeatRepository seatRepository;

    @Override
    @Transactional(readOnly = true)
    public List<SeatView> getSeatsForFlight(String flightId) {
        return seatRepository.findByFlightId(flightId).stream()
                .map(this::toView)
                .toList();
    }

    @Override
    @Transactional
    public SeatView lockSeat(String userId, SeatLockRequest request) {
        Seat seat = seatRepository.findByFlightIdAndSeatNumber(request.getFlightId(), request.getSeatNumber())
                .orElseThrow(() -> new ResourceNotFoundException("Seat not found"));

        refreshLockState(seat);

        if (seat.isLocked() && !userId.equals(seat.getLockedByUserId())) {
            throw new BadRequestException("Seat is currently locked by another user");
        }
        if (!seat.isLocked() && !seat.isAvailable()) {
            throw new BadRequestException("Seat is not available");
        }

        seat.setLockedByUserId(userId);
        seat.setLockedUntil(Instant.now().plus(LOCK_DURATION));
        seat.setAvailable(false);

        seat = seatRepository.save(seat);
        log.info("Seat {} on flight {} locked by {}", seat.getSeatNumber(), seat.getFlightId(), userId);
        return toView(seat);
    }

    @Override
    @Transactional
    public SeatView updateSeatAvailability(String userId, SeatUpdateRequest request) {
        Seat seat = seatRepository.findByFlightIdAndSeatNumber(request.getFlightId(), request.getSeatNumber())
                .orElseThrow(() -> new ResourceNotFoundException("Seat not found"));

        refreshLockState(seat);

        if (seat.isLocked() && !userId.equals(seat.getLockedByUserId())) {
            throw new BadRequestException("You cannot change a seat locked by another user");
        }

        seat.setAvailable(request.isAvailable());
        if (request.isAvailable()) {
            seat.setLockedByUserId(null);
            seat.setLockedUntil(null);
        }

        seat = seatRepository.save(seat);
        log.info("Seat {} on flight {} availability updated to {} by {}",
                seat.getSeatNumber(), seat.getFlightId(), seat.isAvailable(), userId);
        return toView(seat);
    }

    @Override
    @Transactional
    public SeatView upgradeSeatClass(String userId, SeatUpgradeRequest request) {
        Seat seat = seatRepository.findByFlightIdAndSeatNumber(request.getFlightId(), request.getSeatNumber())
                .orElseThrow(() -> new ResourceNotFoundException("Seat not found"));

        refreshLockState(seat);

        if (seat.isLocked() && !userId.equals(seat.getLockedByUserId())) {
            throw new BadRequestException("You cannot upgrade a seat locked by another user");
        }

        seat.setSeatClass(request.getTargetClass());
        seat = seatRepository.save(seat);
        log.info("Seat {} on flight {} upgraded to {} by {}",
                seat.getSeatNumber(), seat.getFlightId(), seat.getSeatClass(), userId);
        return toView(seat);
    }

    private void refreshLockState(Seat seat) {
        if (seat.isLocked() && seat.getLockedUntil().isBefore(Instant.now())) {
            seat.setLockedByUserId(null);
            seat.setLockedUntil(null);
            seat.setAvailable(true);
        }
    }

    private SeatView toView(Seat seat) {
        return SeatView.builder()
                .id(seat.getId())
                .flightId(seat.getFlightId())
                .seatNumber(seat.getSeatNumber())
                .seatClass(seat.getSeatClass())
                .available(seat.isAvailable())
                .lockedUntil(seat.getLockedUntil())
                .lockedByUserId(seat.getLockedByUserId())
                .build();
    }
}

