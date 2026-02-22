package com.example.booking.repository;

import com.example.booking.entity.Booking;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface BookingRepository extends MongoRepository<Booking, String> {
    Optional<Booking> findByPnr(String pnr);
}

