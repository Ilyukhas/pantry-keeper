package com.pantry;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class PantryApplication {
    public static void main(String[] args) {
        SpringApplication.run(PantryApplication.class, args);
    }
}