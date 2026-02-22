package com.example.flight.dto;

import lombok.Builder;
import lombok.Value;

import java.time.LocalDateTime;
import java.util.List;

@Value
@Builder
public class ConnectingFlightResponse {
    List<FlightSegment> segments;
    double totalPrice;
    long totalDurationMinutes;
    int layoverMinutes;
    String via;

    @Value
    @Builder
    public static class FlightSegment {
        String flightId;
        String flightNumber;
        String source;
        String destination;
        LocalDateTime departureTime;
        LocalDateTime arrivalTime;
        double price;
    }
}
