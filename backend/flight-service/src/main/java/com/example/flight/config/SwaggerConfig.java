package com.example.flight.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI flightOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Flight & Route Service API")
                        .version("1.0.0"));
    }
}

