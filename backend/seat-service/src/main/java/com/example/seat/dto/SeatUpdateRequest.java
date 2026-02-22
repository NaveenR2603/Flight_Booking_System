package com.example.seat.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class SeatUpdateRequest {

    @NotBlank
    private String flightId;

    @NotBlank
    private String seatNumber;

    private boolean available;
}

