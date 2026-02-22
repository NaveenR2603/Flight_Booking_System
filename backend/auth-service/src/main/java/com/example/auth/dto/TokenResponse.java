package com.example.auth.dto;

import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class TokenResponse {
    String tokenType;
    String accessToken;
    String refreshToken;
    Long expiresInSeconds;
}

