package com.OrderService.OrderService.Config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class WebClientConfig {

    private final static String IDENTITY_SERVICE_BASE_URL = "http://localhost:8086/identity";
    private final static String CATALOG_SERVICE_BASE_URL = "http://localhost:8087/catalog";

    @Bean
    public WebClient identityWebClient() {
        return WebClient.builder()
                .baseUrl(IDENTITY_SERVICE_BASE_URL)
                .build();
    }

    @Bean
    public WebClient catalogWebClient() {
        return WebClient.builder()
                .baseUrl(CATALOG_SERVICE_BASE_URL)
                .build();
    }
}