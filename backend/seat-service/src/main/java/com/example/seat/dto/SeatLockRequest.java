package com.example.seat.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class SeatLockRequest {

    @NotBlank
    private String flightId;

    @NotBlank
    private String seatNumber;
}

