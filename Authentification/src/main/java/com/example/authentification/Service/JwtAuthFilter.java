package com.example.authentification.Service;


import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

import org.springframework.security.core.userdetails.UserDetailsService;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {


 // Service responsable de la génération, extraction et validation des JWT
    private final JwtService jwtService;
    private final UserDetailsService userDetailsService;
  // Service permettant de charger les informations d'un utilisateur depuis la base
    
    @Autowired
    public JwtAuthFilter(JwtService jwtService, UserDetailsService userDetailsService) {
        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {

       // Récupère le chemin de la requête
        String path = request.getServletPath();
        if (
                path.startsWith("/camunda/") ||
                        path.startsWith("/engine-rest/") ||
                        path.startsWith("/auth/sse/analyses")
        ) {
            filterChain.doFilter(request, response);
            return;
        }

// Extraction du token JWT depuis l'en-tête Authorization
        String token = extractJwtFromRequest(request);

        if (token != null) {
              // Récupère l'email (username) contenu dans le token
            String email = jwtService.extractUsername(token);
            UserDetails userDetails = userDetailsService.loadUserByUsername(email);
    // Vérifie si l'utilisateur existe et si le token est valide
            if (userDetails != null && jwtService.validateToken(token, userDetails)) {
                UsernamePasswordAuthenticationToken authToken =
                        new UsernamePasswordAuthenticationToken(
                                userDetails,
                                null,
                                userDetails.getAuthorities());

                authToken.setDetails(
                        new WebAuthenticationDetailsSource().buildDetails(request));

                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }

        filterChain.doFilter(request, response);
    }
  // Méthode utilitaire pour extraire le token "Bearer xxx" de l'en-tête Authorization
    private String extractJwtFromRequest(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            return header.substring(7); // Supprime "Bearer " du token
        }
        return null;
    }

}