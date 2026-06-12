package com.feedback.feedback.Config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class WebClientConfig {

    @Bean
    public WebClient webClient() {
        return WebClient.builder()
                // Directly connecting to the Identity Service on port 8086
                .baseUrl("http://localhost:8086/identity")
                .build();
    }
}