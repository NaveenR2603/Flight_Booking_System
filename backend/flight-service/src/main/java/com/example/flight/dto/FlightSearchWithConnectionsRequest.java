package com.example.flight.dto;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDate;

@Data
public class FlightSearchWithConnectionsRequest {

    @NotBlank
    private String source;

    @NotBlank
    private String destination;

    @FutureOrPresent
    private LocalDate date;

    private boolean includeConnecting = true;

    private int maxLayoverMinutes = 240; // 4 hours default
}
