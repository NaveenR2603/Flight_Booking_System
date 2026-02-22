package com.example.flight.dto;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class FlightUpdateRequest {

    @NotBlank
    private String flightNumber;

    @NotBlank
    private String routeId;

    @NotBlank
    private String aircraftId;

    @NotNull
    @Future
    private LocalDateTime departureTime;

    @NotNull
    @Future
    private LocalDateTime arrivalTime;

    @Min(0)
    private double basePrice;
}

