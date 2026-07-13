package com.example.authentification.Service;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class WebSecurityConfig {

    @Bean
    public BCryptPasswordEncoder passwordEncoderSecurityConfig() {
             // Retourne une instance de BCryptPasswordEncoder
        return new BCryptPasswordEncoder();
    }
}
