//Gère l’inscription et la connexion des utilisateurs.

// Utilise JWT pour générer un token lors de la connexion.

package com.example.authentification.controller;

import com.example.authentification.Repository.UserRepository;
import com.example.authentification.Service.JwtService;
import com.example.authentification.dto.AuthResponse;
import com.example.authentification.entity.User;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
 // Dépendances injectées via le constructeur
public class AuthController {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;

    public AuthController(UserRepository userRepository,
                          JwtService jwtService,
                          PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
    }
// Endpoint pour l'inscription d'un nouvel utilisateur
    @PostMapping("/register")
    public String register(@RequestBody User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userRepository.save(user);
        return "User registered successfully!";
    }
// Endpoint pour la connexion
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
         // Cherche l'utilisateur par email
        User dbUser = userRepository.findByEmail(user.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));
  // Vérifie si le mot de passe fourni correspond au mot de passe haché en base
        if (passwordEncoder.matches(user.getPassword(), dbUser.getPassword())) {
              // Génère un token JWT si mot de passe correct
            AuthResponse authResponse = jwtService.generateToken(dbUser);
            return ResponseEntity.ok(authResponse);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
    }
}