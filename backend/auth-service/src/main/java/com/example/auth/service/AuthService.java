package com.example.auth.service;

import com.example.auth.dto.*;

public interface AuthService {
    UserResponse register(RegisterRequest request);
    TokenResponse login(LoginRequest request);
    TokenResponse refresh(RefreshTokenRequest request);
    void logout(LogoutRequest request);
    boolean validateAccessToken(String token);
    TokenResponse googleAuth(GoogleAuthRequest request);
    TokenResponse googleRegister(GoogleAuthRequest request);
}

