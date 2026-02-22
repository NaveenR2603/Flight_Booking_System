package com.example.flight.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AircraftRequest {

    @NotBlank
    private String code;

    @NotBlank
    private String model;

    @Min(1)
    private int totalSeats;

    @Min(0)
    private int businessSeats;

    @Min(0)
    private int economySeats;
}

