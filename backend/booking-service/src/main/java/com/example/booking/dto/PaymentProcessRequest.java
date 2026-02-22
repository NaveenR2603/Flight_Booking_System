package com.example.booking.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class PaymentProcessRequest {

    @NotBlank
    private String bookingId;

    @Min(0)
    private double amount;

    private String provider = "MOCK";
}

