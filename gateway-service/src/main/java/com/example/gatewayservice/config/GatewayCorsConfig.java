package com.example.gatewayservice.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.reactive.CorsWebFilter;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;
import org.springframework.web.cors.CorsConfiguration;

@Configuration
public class GatewayCorsConfig {

    @Bean
    public CorsWebFilter corsWebFilter() {
        // Création d'une configuration CORS spécifique au Gateway
        CorsConfiguration config = new CorsConfiguration();

        // Autorise l’envoi de cookies ou de tokens dans les requêtes
        config.setAllowCredentials(true);

        // Autorise uniquement le front-end React (port 3000) à appeler le Gateway
        config.addAllowedOrigin("http://localhost:3000");
        
        // Autorise toutes les méthodes HTTP (GET, POST, PUT, DELETE…)
        config.addAllowedMethod("*");
        
        // Autorise tous les headers envoyés par le front
        config.addAllowedHeader("*");

        // Permet d'exposer certains headers importants aux réponses comme Authorization
        config.addExposedHeader("Authorization");
        config.addExposedHeader("X-Requested-With");
        
        // Définir la durée pendant laquelle le navigateur peut mettre en cache la configuration CORS
        config.setMaxAge(3600L);

        // Applique cette configuration à toutes les routes du gateway
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return new CorsWebFilter(source);
    }
}
