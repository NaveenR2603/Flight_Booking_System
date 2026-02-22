package com.example.auth.dto;

import lombok.Builder;
import lombok.Value;

import java.util.Set;
import java.util.UUID;

@Value
@Builder
public class UserResponse {
    UUID id;
    String email;
    String firstName;
    String lastName;
    Set<String> roles;
}

