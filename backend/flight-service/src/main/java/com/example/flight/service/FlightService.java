package com.example.flight.service;

import com.example.flight.dto.*;

import java.util.List;

public interface FlightService {

    FlightResponse createFlight(FlightCreateRequest request);

    FlightResponse updateFlight(String id, FlightUpdateRequest request);

    void deleteFlight(String id);

    List<FlightResponse> searchFlights(FlightSearchRequest request);

    List<ConnectingFlightResponse> searchFlightsWithConnections(FlightSearchWithConnectionsRequest request);

    void createRoute(RouteRequest request);

    void createAircraft(AircraftRequest request);
}

