package com.example.flight.dto;

import lombok.Builder;
import lombok.Value;

import java.time.LocalDateTime;

@Value
@Builder
public class FlightResponse {
    String id;
    String flightNumber;
    String routeId;
    String aircraftId;
    LocalDateTime departureTime;
    LocalDateTime arrivalTime;
    double basePrice;
    boolean active;
}

