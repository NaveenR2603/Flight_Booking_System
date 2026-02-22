package com.example.flight.repository;

import com.example.flight.entity.Route;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface RouteRepository extends MongoRepository<Route, String> {
    Optional<Route> findBySourceAndDestination(String source, String destination);
    List<Route> findBySource(String source);
    List<Route> findByDestination(String destination);
}

