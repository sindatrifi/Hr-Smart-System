package com.example.gatewayservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class GatewayServiceApplication {

    public static void main(String[] args) {
        // Point d’entrée principal du service Gateway
        // Lance l'application Spring Boot et initialise le Gateway
        SpringApplication.run(GatewayServiceApplication.class, args);
    }

}
