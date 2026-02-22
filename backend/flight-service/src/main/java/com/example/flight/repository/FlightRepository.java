package com.example.flight.repository;

import com.example.flight.entity.Flight;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface FlightRepository extends MongoRepository<Flight, String> {

    List<Flight> findByRouteIdAndDepartureTimeBetweenAndActiveIsTrue(
            String routeId,
            LocalDateTime from,
            LocalDateTime to
    );
}

