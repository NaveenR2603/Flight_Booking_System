package com.example.flight.controller;

import com.example.flight.dto.*;
import com.example.flight.service.FlightService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/flights")
@RequiredArgsConstructor
public class FlightController {

    private final FlightService flightService;

    private boolean isAdmin(String rolesHeader) {
        return rolesHeader != null && rolesHeader.contains("ADMIN");
    }

    @PostMapping
    public ResponseEntity<FlightResponse> createFlight(@RequestHeader("X-User-Roles") String roles,
                                                       @Valid @RequestBody FlightCreateRequest request) {
        if (!isAdmin(roles)) {
            return ResponseEntity.status(403).build();
        }
        return ResponseEntity.ok(flightService.createFlight(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<FlightResponse> updateFlight(@RequestHeader("X-User-Roles") String roles,
                                                       @PathVariable String id,
                                                       @Valid @RequestBody FlightUpdateRequest request) {
        if (!isAdmin(roles)) {
            return ResponseEntity.status(403).build();
        }
        return ResponseEntity.ok(flightService.updateFlight(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFlight(@RequestHeader("X-User-Roles") String roles,
                                             @PathVariable String id) {
        if (!isAdmin(roles)) {
            return ResponseEntity.status(403).build();
        }
        flightService.deleteFlight(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/search")
    public ResponseEntity<List<FlightResponse>> searchFlights(@Valid @RequestBody FlightSearchRequest request) {
        return ResponseEntity.ok(flightService.searchFlights(request));
    }

    @PostMapping("/search/connections")
    public ResponseEntity<List<ConnectingFlightResponse>> searchWithConnections(
            @Valid @RequestBody FlightSearchWithConnectionsRequest request) {
        return ResponseEntity.ok(flightService.searchFlightsWithConnections(request));
    }

    @PostMapping("/routes")
    public ResponseEntity<Void> createRoute(@RequestHeader("X-User-Roles") String roles,
                                            @Valid @RequestBody RouteRequest request) {
        if (!isAdmin(roles)) {
            return ResponseEntity.status(403).build();
        }
        flightService.createRoute(request);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/aircraft")
    public ResponseEntity<Void> createAircraft(@RequestHeader("X-User-Roles") String roles,
                                               @Valid @RequestBody AircraftRequest request) {
        if (!isAdmin(roles)) {
            return ResponseEntity.status(403).build();
        }
        flightService.createAircraft(request);
        return ResponseEntity.noContent().build();
    }
}

