package com.example.booking.controller;

import com.example.booking.dto.*;
import com.example.booking.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

@Slf4j
@RestController
@RequestMapping("/booking")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping("/create")
    public ResponseEntity<BookingResponse> create(@Valid @RequestBody BookingCreateRequest request,
                                                  Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        BookingResponse created = bookingService.createBooking(userId, request);

        URI location = ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/booking/{pnr}")
                .buildAndExpand(created.getPnr())
                .toUri();

        return ResponseEntity.created(location).body(created);
    }

    @GetMapping("/{pnr}")
    public ResponseEntity<BookingResponse> get(@PathVariable String pnr) {
        return ResponseEntity.ok(bookingService.getBookingByPnr(pnr));
    }

    @PostMapping("/cancel")
    public ResponseEntity<CancelBookingResponse> cancel(@Valid @RequestBody CancelBookingRequest request,
                                                        Authentication authentication) {
        String userId = (String) authentication.getPrincipal();
        return ResponseEntity.ok(bookingService.cancelBooking(userId, request.getPnr()));
    }
}

