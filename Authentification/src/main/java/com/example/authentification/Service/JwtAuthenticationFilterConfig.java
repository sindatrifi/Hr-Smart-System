//Spring Security utilise ce filtre pour intercepter toutes les requêtes et vérifier les tokens JWT.
package com.example.authentification.Service;

import com.example.authentification.security.JwtAuthenticationFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.userdetails.UserDetailsService;

@Configuration
   // Service responsable de la gestion du JWT : extraction, validation, etc.
public class JwtAuthenticationFilterConfig {

    private final JwtService jwtService;
    // Service permettant de charger les informations de l'utilisateur depuis la base
    private final UserDetailsService userDetailsService;

    public JwtAuthenticationFilterConfig(JwtService jwtService,
                                         UserDetailsService userDetailsService) {
        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }
 // Création d'un bean Spring pour instancier le filtre JWT
    // Cela permet que le filtre soit géré par Spring et injecté automatiquement
    @Bean
    public JwtAuthenticationFilter jwtAuthenticationFilter() {
        return new JwtAuthenticationFilter(jwtService, userDetailsService);
    }
}