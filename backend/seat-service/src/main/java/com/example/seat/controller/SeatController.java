package com.example.seat.controller;

import com.example.seat.dto.*;
import com.example.seat.service.SeatService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/seats")
@RequiredArgsConstructor
public class SeatController {

    private final SeatService seatService;

    @GetMapping("/{flightId}")
    public ResponseEntity<List<SeatView>> getSeats(@PathVariable String flightId) {
        return ResponseEntity.ok(seatService.getSeatsForFlight(flightId));
    }

    @PostMapping("/lock")
    public ResponseEntity<SeatView> lockSeat(@Valid @RequestBody SeatLockRequest request,
                                             Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(seatService.lockSeat(userId, request));
    }

    @PostMapping("/update")
    public ResponseEntity<SeatView> updateSeat(@Valid @RequestBody SeatUpdateRequest request,
                                               Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(seatService.updateSeatAvailability(userId, request));
    }

    @PostMapping("/upgrade")
    public ResponseEntity<SeatView> upgradeSeat(@Valid @RequestBody SeatUpgradeRequest request,
                                                Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(seatService.upgradeSeatClass(userId, request));
    }
}

