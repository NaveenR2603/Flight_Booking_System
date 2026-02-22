package com.example.booking.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class BookingCreateRequest {

    @NotBlank
    private String flightId;

    @NotBlank
    private String seatId;
}

