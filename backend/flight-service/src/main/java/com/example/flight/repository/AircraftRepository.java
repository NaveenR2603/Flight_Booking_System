package com.example.flight.repository;

import com.example.flight.entity.Aircraft;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface AircraftRepository extends MongoRepository<Aircraft, String> {
}

