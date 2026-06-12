package com.OrderService.OrderService.Config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CoreConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        // Allows all endpoints to be accessed
        registry.addMapping("/**")
                // Allow the common ports used by React/Vite development servers
                .allowedOrigins("http://localhost:5173", "http://127.0.0.1:5173")
                // Allows the methods needed for the dashboard (GET/POST/PUT/DELETE)
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }
}