package com.example.seat.dto;

import com.example.seat.entity.SeatClass;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class SeatUpgradeRequest {

    @NotBlank
    private String flightId;

    @NotBlank
    private String seatNumber;

    @NotNull
    private SeatClass targetClass;
}

