package com.example.authentification.security;

import com.example.authentification.Service.JwtService;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
 // Déclaration des services nécessaires pour vérifier et charger l'utilisateur
    private final JwtService jwtService;
    private final UserDetailsService userDetailsService;

    public JwtAuthenticationFilter(JwtService jwtService, UserDetailsService userDetailsService) {
        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
          // Extraction du JWT depuis l'en-tête Authorization
        String token = extractJwtFromRequest(request);
 // Extraire l'email de l'utilisateur à partir du token
        if (token != null ) {
            String email = jwtService.extractUsername(token);
            UserDetails userDetails = userDetailsService.loadUserByUsername(email);
// Créer un objet d'authentification Spring avec les rôles de l'utilisateur
            if (userDetails != null) {
                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                        userDetails, null, userDetails.getAuthorities());
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                // Stocker l'authentification dans le contexte de sécurité Spring
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }
  // Continuer le traitement de la requête vers les autres filtres ou controllers
        filterChain.doFilter(request, response);
    }
// Méthode utilitaire pour récupérer le token JWT depuis l'en-tête Authorization
    private String extractJwtFromRequest(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            return header.substring(7); // Supprime "Bearer " du token
        }
        return null;
    }
}