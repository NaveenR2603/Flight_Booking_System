package com.example.auth.service.impl;

import com.example.auth.config.JwtProperties;
import com.example.auth.config.JwtTokenProvider;
import com.example.auth.dto.*;
import com.example.auth.entity.RefreshToken;
import com.example.auth.entity.RoleName;
import com.example.auth.entity.User;
import com.example.auth.exception.BadRequestException;
import com.example.auth.exception.UnauthorizedException;
import com.example.auth.repository.RefreshTokenRepository;
import com.example.auth.repository.RoleRepository;
import com.example.auth.repository.UserRepository;
import com.example.auth.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;
    private final JwtProperties jwtProperties;

    @Override
    @Transactional
    public UserResponse register(RegisterRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new BadRequestException("Email already registered");
        }

        var userRole = roleRepository.findByName(RoleName.USER)
                .orElseThrow(() -> new IllegalStateException("USER role not initialized"));

        User user = User.builder()
                .email(email)
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .firstName(request.getFirstName().trim())
                .lastName(request.getLastName().trim())
                .roles(Set.of(userRole))
                .build();

        user = userRepository.save(user);
        log.info("Registered new user {}", user.getId());

        return toUserResponse(user);
    }

    @Override
    @Transactional
    public TokenResponse login(LoginRequest request) {
        String email = request.getEmail().trim().toLowerCase();

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.getPassword())
        );

        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new UnauthorizedException("Invalid credentials"));

        var roleNames = user.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toSet());
        String accessToken = jwtTokenProvider.generateAccessToken(user.getId().toString(), roleNames);

        RefreshToken refreshToken = RefreshToken.builder()
                .token(UUID.randomUUID().toString() + UUID.randomUUID())
                .user(user)
                .expiresAt(Instant.now().plusMillis(jwtProperties.getRefreshTokenExpirationMs()))
                .revoked(false)
                .build();
        refreshTokenRepository.save(refreshToken);

        return TokenResponse.builder()
                .tokenType("Bearer")
                .accessToken(accessToken)
                .refreshToken(refreshToken.getToken())
                .expiresInSeconds(jwtProperties.getAccessTokenExpirationMs() / 1000)
                .build();
    }

    @Override
    @Transactional
    public TokenResponse refresh(RefreshTokenRequest request) {
        RefreshToken existing = refreshTokenRepository.findByToken(request.getRefreshToken())
                .orElseThrow(() -> new UnauthorizedException("Invalid refresh token"));

        if (existing.isRevoked() || existing.getExpiresAt().isBefore(Instant.now())) {
            throw new UnauthorizedException("Refresh token expired or revoked");
        }

        User user = existing.getUser();
        var roleNames = user.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toSet());

        existing.setRevoked(true);
        refreshTokenRepository.save(existing);

        RefreshToken rotated = RefreshToken.builder()
                .token(UUID.randomUUID().toString() + UUID.randomUUID())
                .user(user)
                .expiresAt(Instant.now().plusMillis(jwtProperties.getRefreshTokenExpirationMs()))
                .revoked(false)
                .build();
        refreshTokenRepository.save(rotated);

        String accessToken = jwtTokenProvider.generateAccessToken(user.getId().toString(), roleNames);

        return TokenResponse.builder()
                .tokenType("Bearer")
                .accessToken(accessToken)
                .refreshToken(rotated.getToken())
                .expiresInSeconds(jwtProperties.getAccessTokenExpirationMs() / 1000)
                .build();
    }

    @Override
    @Transactional
    public void logout(LogoutRequest request) {
        refreshTokenRepository.findByToken(request.getRefreshToken()).ifPresent(rt -> {
            rt.setRevoked(true);
            refreshTokenRepository.save(rt);
            log.info("Refresh token revoked for user {}", rt.getUser().getId());
        });
    }

    @Override
    public boolean validateAccessToken(String token) {
        return jwtTokenProvider.validate(token);
    }

    @Override
    @Transactional
    public TokenResponse googleAuth(GoogleAuthRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new UnauthorizedException("User not found. Please register first."));

        var roleNames = user.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toSet());
        String accessToken = jwtTokenProvider.generateAccessToken(user.getId().toString(), roleNames);

        RefreshToken refreshToken = RefreshToken.builder()
                .token(UUID.randomUUID().toString() + UUID.randomUUID())
                .user(user)
                .expiresAt(Instant.now().plusMillis(jwtProperties.getRefreshTokenExpirationMs()))
                .revoked(false)
                .build();
        refreshTokenRepository.save(refreshToken);

        log.info("Google OAuth login for user {}", user.getId());
        return TokenResponse.builder()
                .tokenType("Bearer")
                .accessToken(accessToken)
                .refreshToken(refreshToken.getToken())
                .expiresInSeconds(jwtProperties.getAccessTokenExpirationMs() / 1000)
                .build();
    }

    @Override
    @Transactional
    public TokenResponse googleRegister(GoogleAuthRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new BadRequestException("Email already registered");
        }

        var userRole = roleRepository.findByName(RoleName.USER)
                .orElseThrow(() -> new IllegalStateException("USER role not initialized"));

        // Generate a random password for OAuth users (they won't use it)
        String randomPassword = UUID.randomUUID().toString() + UUID.randomUUID().toString();

        User user = User.builder()
                .email(email)
                .passwordHash(passwordEncoder.encode(randomPassword))
                .firstName(request.getFirstName().trim())
                .lastName(request.getLastName().trim())
                .roles(Set.of(userRole))
                .build();

        user = userRepository.save(user);
        log.info("Registered new user via Google OAuth {}", user.getId());

        var roleNames = user.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toSet());
        String accessToken = jwtTokenProvider.generateAccessToken(user.getId().toString(), roleNames);

        RefreshToken refreshToken = RefreshToken.builder()
                .token(UUID.randomUUID().toString() + UUID.randomUUID())
                .user(user)
                .expiresAt(Instant.now().plusMillis(jwtProperties.getRefreshTokenExpirationMs()))
                .revoked(false)
                .build();
        refreshTokenRepository.save(refreshToken);

        return TokenResponse.builder()
                .tokenType("Bearer")
                .accessToken(accessToken)
                .refreshToken(refreshToken.getToken())
                .expiresInSeconds(jwtProperties.getAccessTokenExpirationMs() / 1000)
                .build();
    }

    private UserResponse toUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .roles(user.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toSet()))
                .build();
    }
}

