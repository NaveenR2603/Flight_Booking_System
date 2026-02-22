package com.example.auth.config;

import com.example.auth.entity.Role;
import com.example.auth.entity.RoleName;
import com.example.auth.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;

    @Override
    public void run(String... args) {
        ensureRole(RoleName.ADMIN);
        ensureRole(RoleName.USER);
    }

    private void ensureRole(RoleName name) {
        roleRepository.findByName(name).orElseGet(() -> {
            log.info("Creating role {}", name);
            return roleRepository.save(Role.builder().name(name).build());
        });
    }
}

