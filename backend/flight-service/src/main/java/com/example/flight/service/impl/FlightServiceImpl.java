package com.example.flight.service.impl;

import com.example.flight.dto.*;
import com.example.flight.entity.Aircraft;
import com.example.flight.entity.Flight;
import com.example.flight.entity.Route;
import com.example.flight.exception.BadRequestException;
import com.example.flight.exception.ResourceNotFoundException;
import com.example.flight.repository.AircraftRepository;
import com.example.flight.repository.FlightRepository;
import com.example.flight.repository.RouteRepository;
import com.example.flight.service.FlightService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class FlightServiceImpl implements FlightService {

    private final FlightRepository flightRepository;
    private final RouteRepository routeRepository;
    private final AircraftRepository aircraftRepository;

    @Override
    @Transactional
    public FlightResponse createFlight(FlightCreateRequest request) {
        validateTimes(request.getDepartureTime(), request.getArrivalTime());

        ensureRouteExists(request.getRouteId());
        ensureAircraftExists(request.getAircraftId());

        Flight flight = Flight.builder()
                .id(Flight.newId())
                .flightNumber(request.getFlightNumber())
                .routeId(request.getRouteId())
                .aircraftId(request.getAircraftId())
                .departureTime(request.getDepartureTime())
                .arrivalTime(request.getArrivalTime())
                .basePrice(request.getBasePrice())
                .active(true)
                .build();

        flight = flightRepository.save(flight);
        log.info("Created flight {}", flight.getId());
        return toResponse(flight);
    }

    @Override
    @Transactional
    public FlightResponse updateFlight(String id, FlightUpdateRequest request) {
        validateTimes(request.getDepartureTime(), request.getArrivalTime());
        Flight flight = flightRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Flight not found"));

        ensureRouteExists(request.getRouteId());
        ensureAircraftExists(request.getAircraftId());

        flight.setFlightNumber(request.getFlightNumber());
        flight.setRouteId(request.getRouteId());
        flight.setAircraftId(request.getAircraftId());
        flight.setDepartureTime(request.getDepartureTime());
        flight.setArrivalTime(request.getArrivalTime());
        flight.setBasePrice(request.getBasePrice());

        flight = flightRepository.save(flight);
        log.info("Updated flight {}", flight.getId());
        return toResponse(flight);
    }

    @Override
    @Transactional
    public void deleteFlight(String id) {
        if (!flightRepository.existsById(id)) {
            throw new ResourceNotFoundException("Flight not found");
        }
        flightRepository.deleteById(id);
        log.info("Deleted flight {}", id);
    }

    @Override
    @Transactional(readOnly = true)
    public List<FlightResponse> searchFlights(FlightSearchRequest request) {
        Route route = routeRepository.findBySourceAndDestination(
                        request.getSource(), request.getDestination())
                .orElseThrow(() -> new ResourceNotFoundException("Route not found"));

        LocalDate date = request.getDate();
        LocalDateTime from = date.atStartOfDay();
        LocalDateTime to = from.plusDays(1);

        return flightRepository
                .findByRouteIdAndDepartureTimeBetweenAndActiveIsTrue(route.getId(), from, to)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public void createRoute(RouteRequest request) {
        Route route = Route.builder()
                .id(Route.newId())
                .source(request.getSource())
                .destination(request.getDestination())
                .connecting(request.isConnecting())
                .via(request.getVia())
                .build();
        routeRepository.save(route);
        log.info("Created route {} -> {}", route.getSource(), route.getDestination());
    }

    @Override
    @Transactional
    public void createAircraft(AircraftRequest request) {
        if (request.getBusinessSeats() + request.getEconomySeats() > request.getTotalSeats()) {
            throw new BadRequestException("Seat breakdown exceeds total seats");
        }

        Aircraft aircraft = Aircraft.builder()
                .id(Aircraft.newId())
                .code(request.getCode())
                .model(request.getModel())
                .totalSeats(request.getTotalSeats())
                .businessSeats(request.getBusinessSeats())
                .economySeats(request.getEconomySeats())
                .build();

        aircraftRepository.save(aircraft);
        log.info("Created aircraft {} ({})", aircraft.getCode(), aircraft.getModel());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ConnectingFlightResponse> searchFlightsWithConnections(FlightSearchWithConnectionsRequest request) {
        List<ConnectingFlightResponse> results = new ArrayList<>();

        LocalDate date = request.getDate();
        LocalDateTime from = date.atStartOfDay();
        LocalDateTime to = from.plusDays(1);

        // First, try direct flights
        Route directRoute = routeRepository.findBySourceAndDestination(
                request.getSource(), request.getDestination()).orElse(null);

        if (directRoute != null) {
            List<Flight> directFlights = flightRepository
                    .findByRouteIdAndDepartureTimeBetweenAndActiveIsTrue(directRoute.getId(), from, to);

            for (Flight flight : directFlights) {
                Route route = routeRepository.findById(flight.getRouteId()).orElse(null);
                if (route != null) {
                    results.add(ConnectingFlightResponse.builder()
                            .segments(List.of(ConnectingFlightResponse.FlightSegment.builder()
                                    .flightId(flight.getId())
                                    .flightNumber(flight.getFlightNumber())
                                    .source(route.getSource())
                                    .destination(route.getDestination())
                                    .departureTime(flight.getDepartureTime())
                                    .arrivalTime(flight.getArrivalTime())
                                    .price(flight.getBasePrice())
                                    .build()))
                            .totalPrice(flight.getBasePrice())
                            .totalDurationMinutes(ChronoUnit.MINUTES.between(
                                    flight.getDepartureTime(), flight.getArrivalTime()))
                            .layoverMinutes(0)
                            .via(null)
                            .build());
                }
            }
        }

        // If includeConnecting is true, find connecting flights
        if (request.isIncludeConnecting()) {
            List<Route> routesFromSource = routeRepository.findBySource(request.getSource());
            List<Route> routesToDestination = routeRepository.findByDestination(request.getDestination());

            for (Route firstLeg : routesFromSource) {
                String intermediate = firstLeg.getDestination();
                if (intermediate.equals(request.getDestination())) continue; // Already direct

                Route secondLeg = routeRepository.findBySourceAndDestination(
                        intermediate, request.getDestination()).orElse(null);

                if (secondLeg != null) {
                    List<Flight> firstFlights = flightRepository
                            .findByRouteIdAndDepartureTimeBetweenAndActiveIsTrue(firstLeg.getId(), from, to);
                    List<Flight> secondFlights = flightRepository
                            .findByRouteIdAndDepartureTimeBetweenAndActiveIsTrue(secondLeg.getId(), from, to);

                    for (Flight firstFlight : firstFlights) {
                        LocalDateTime firstArrival = firstFlight.getArrivalTime();
                        LocalDateTime maxSecondDeparture = firstArrival.plusMinutes(request.getMaxLayoverMinutes());

                        for (Flight secondFlight : secondFlights) {
                            if (secondFlight.getDepartureTime().isAfter(firstArrival) &&
                                    secondFlight.getDepartureTime().isBefore(maxSecondDeparture)) {

                                long layover = ChronoUnit.MINUTES.between(
                                        firstArrival, secondFlight.getDepartureTime());

                                Route firstRoute = routeRepository.findById(firstFlight.getRouteId()).orElse(null);
                                Route secondRoute = routeRepository.findById(secondFlight.getRouteId()).orElse(null);

                                if (firstRoute != null && secondRoute != null) {
                                    results.add(ConnectingFlightResponse.builder()
                                            .segments(List.of(
                                                    ConnectingFlightResponse.FlightSegment.builder()
                                                            .flightId(firstFlight.getId())
                                                            .flightNumber(firstFlight.getFlightNumber())
                                                            .source(firstRoute.getSource())
                                                            .destination(firstRoute.getDestination())
                                                            .departureTime(firstFlight.getDepartureTime())
                                                            .arrivalTime(firstFlight.getArrivalTime())
                                                            .price(firstFlight.getBasePrice())
                                                            .build(),
                                                    ConnectingFlightResponse.FlightSegment.builder()
                                                            .flightId(secondFlight.getId())
                                                            .flightNumber(secondFlight.getFlightNumber())
                                                            .source(secondRoute.getSource())
                                                            .destination(secondRoute.getDestination())
                                                            .departureTime(secondFlight.getDepartureTime())
                                                            .arrivalTime(secondFlight.getArrivalTime())
                                                            .price(secondFlight.getBasePrice())
                                                            .build()
                                            ))
                                            .totalPrice(firstFlight.getBasePrice() + secondFlight.getBasePrice())
                                            .totalDurationMinutes(ChronoUnit.MINUTES.between(
                                                    firstFlight.getDepartureTime(), secondFlight.getArrivalTime()))
                                            .layoverMinutes((int) layover)
                                            .via(intermediate)
                                            .build());
                                }
                            }
                        }
                    }
                }
            }
        }

        return results.stream()
                .sorted((a, b) -> Double.compare(a.getTotalPrice(), b.getTotalPrice()))
                .collect(Collectors.toList());
    }

    private void validateTimes(LocalDateTime departure, LocalDateTime arrival) {
        if (!arrival.isAfter(departure)) {
            throw new BadRequestException("Arrival time must be after departure time");
        }
    }

    private void ensureRouteExists(String routeId) {
        routeRepository.findById(routeId)
                .orElseThrow(() -> new BadRequestException("Route does not exist: " + routeId));
    }

    private void ensureAircraftExists(String aircraftId) {
        aircraftRepository.findById(aircraftId)
                .orElseThrow(() -> new BadRequestException("Aircraft does not exist: " + aircraftId));
    }

    private FlightResponse toResponse(Flight flight) {
        return FlightResponse.builder()
                .id(flight.getId())
                .flightNumber(flight.getFlightNumber())
                .routeId(flight.getRouteId())
                .aircraftId(flight.getAircraftId())
                .departureTime(flight.getDepartureTime())
                .arrivalTime(flight.getArrivalTime())
                .basePrice(flight.getBasePrice())
                .active(flight.isActive())
                .build();
    }
}

