package com.example.seat.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI seatOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Seat Management Service API")
                        .version("1.0.0"));
    }
}

