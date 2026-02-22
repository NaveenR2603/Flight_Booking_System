package com.example.flight.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.UUID;

@Document(collection = "aircraft")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Aircraft {

    @Id
    private String id;

    private String code;       // e.g., A320
    private String model;      // e.g., Airbus A320
    private int totalSeats;
    private int businessSeats;
    private int economySeats;

    public static String newId() {
        return UUID.randomUUID().toString();
    }
}

