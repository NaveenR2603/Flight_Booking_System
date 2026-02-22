package com.example.flight.config;

import com.example.flight.entity.Aircraft;
import com.example.flight.entity.Flight;
import com.example.flight.entity.Route;
import com.example.flight.repository.AircraftRepository;
import com.example.flight.repository.FlightRepository;
import com.example.flight.repository.RouteRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Slf4j
@Component
@RequiredArgsConstructor
public class FlightDataInitializer implements CommandLineRunner {

    private final RouteRepository routeRepository;
    private final AircraftRepository aircraftRepository;
    private final FlightRepository flightRepository;

    @Override
    public void run(String... args) {
        seedRoutes();
        seedAircraft();
        seedFlights();
    }

    private void seedRoutes() {
        if (routeRepository.count() > 0) return;
        String[][] routes = {
            {"BLR", "DEL"}, {"DEL", "BOM"}, {"BOM", "BLR"}, {"MAA", "DEL"},
            {"HYD", "BLR"}, {"CCU", "DEL"}, {"DEL", "GOI"}, {"BLR", "MAA"}
        };
        for (String[] r : routes) {
            routeRepository.save(Route.builder()
                .id(Route.newId())
                .source(r[0])
                .destination(r[1])
                .connecting(false)
                .build());
        }
        log.info("Seeded {} routes", routes.length);
    }

    private void seedAircraft() {
        if (aircraftRepository.count() > 0) return;
        aircraftRepository.save(Aircraft.builder()
            .id(Aircraft.newId())
            .code("A320")
            .model("Airbus A320")
            .totalSeats(180)
            .businessSeats(12)
            .economySeats(168)
            .build());
        log.info("Seeded aircraft");
    }

    private void seedFlights() {
        if (flightRepository.count() > 0) return;
        var routes = routeRepository.findAll();
        var aircraft = aircraftRepository.findAll().get(0);
        if (routes.isEmpty() || aircraft == null) return;

        for (int i = 0; i < Math.min(6, routes.size()); i++) {
            var route = routes.get(i);
            LocalDate today = LocalDate.now();
            Flight f = Flight.builder()
                .id(Flight.newId())
                .flightNumber("SH" + (100 + i))
                .routeId(route.getId())
                .aircraftId(aircraft.getId())
                .departureTime(today.atTime(7 + i, 10))
                .arrivalTime(today.atTime(8 + i, 15))
                .basePrice(4000 + i * 500)
                .active(true)
                .build();
            flightRepository.save(f);
        }
        log.info("Seeded sample flights");
    }
}
