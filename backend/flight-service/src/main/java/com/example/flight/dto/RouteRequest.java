package com.example.flight.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class RouteRequest {

    @NotBlank
    private String source;

    @NotBlank
    private String destination;

    private boolean connecting;

    private String via;
}

