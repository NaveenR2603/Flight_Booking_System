package com.example.flight.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.UUID;

@Document(collection = "flights")
@CompoundIndex(
        name = "idx_flights_route_departure",
        def = "{'routeId': 1, 'departureTime': 1}"
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Flight {

    @Id
    private String id;

    private String flightNumber;
    private String routeId;
    private String aircraftId;
    private LocalDateTime departureTime;
    private LocalDateTime arrivalTime;
    private double basePrice;
    private boolean active;

    public static String newId() {
        return UUID.randomUUID().toString();
    }
}

