//Gère la modification et réinitialisation des mots de passe.
//Permet de sécuriser les mots de passe oubliés et de les réinitialiser via email ou JWT.

package com.example.authentification.controller;
import com.example.authentification.Repository.UserRepository;
import com.example.authentification.Service.EmailService;
import com.example.authentification.Service.JwtService;
import com.example.authentification.Service.PasswordGenerator;
import com.example.authentification.Service.UserService;
import com.example.authentification.dto.ChangePasswordRequest;
import com.example.authentification.dto.NewPasswordRequest;
import com.example.authentification.entity.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class PasswordController {
    @Autowired
    private JwtService jwtService;

    @Autowired
    UserRepository userRepository ;
    @Autowired
    private UserService userService;

    @Autowired
    private EmailService emailService;

    // Endpoint pour changer le mot de passe existant
    @PutMapping("/modifier/{email}")
public ResponseEntity<String> changePassword(
        @PathVariable String email,
        @RequestBody ChangePasswordRequest changePasswordRequest) {

    System.out.println("📩 Email reçu : " + email);
    System.out.println("📩 Ancien mot de passe : " + changePasswordRequest.getOldPassword());
    System.out.println("📩 Nouveau mot de passe : " + changePasswordRequest.getNewPassword());

    // Appelle le service pour effectuer le changement
    boolean isChanged = userService.changePassword(email,
            changePasswordRequest.getOldPassword(),
            changePasswordRequest.getNewPassword());
 
    // Retour selon succès ou échec
    if (isChanged) {
        return ResponseEntity.status(HttpStatus.OK).body("Password changed successfully");
    } else {
        System.out.println("⚠️ Échec du changement de mot de passe pour " + email);
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid email or old password");
    }
}
// Endpoint pour réinitialiser le mot de passe en générant un mot de passe aléatoire
    @PostMapping("/reset-password/{email}")
    public String resetPassword(@PathVariable String email) {
        Optional<User> user = userRepository.findByEmail(email);
        if (!user.isPresent()) {
            return "No user found with this email.";
        }

        // Génération du mot de passe aléatoire
        String newPassword = PasswordGenerator.generateRandomPassword(12); // Password length

        // Mise à jour du mot de passe en base
        userService.updatePassword(email, newPassword);

        // Envoi du mot de passe par email
        String subject = "Password Reset";
        String message = "Your new password is: " + newPassword + "\n\n"
                + "Please change this password after logging in.";
        emailService.sendEmail(email, subject, message);

        return "An email with a new password has been sent to your address.";
    }

    // Endpoint pour réinitialiser le mot de passe via un lien sécurisé avec token JWT
    @PostMapping("/reset-password1/{email}")
    public String resetPassword1(@PathVariable String email) {
        Optional<User> optionalUser = userRepository.findByEmail(email);
        if (optionalUser.isPresent()) {
            User user = optionalUser.get();

            // Générer un token
            String token = String.valueOf(jwtService.generateToken(user));
            LocalDateTime tokenExpiration = LocalDateTime.now().plusMinutes(2);
            user.setResetToken(token);
            user.setTokenExpiration(tokenExpiration);
            userRepository.save(user);
            System.out.println("User after saving: " + user);

            // Envoi du lien de réinitialisation par email
            String resetLink = "http://localhost:3000/reset-password1?token=" + token;
            emailService.sendEmail2(email, resetLink);

            return "Un lien de réinitialisation a été envoyé à votre email.";
        } else {
            return "No user found with this email.";
        }

    }

// Endpoint pour définir le nouveau mot de passe après clic sur le lien
    @PostMapping("/new-password")
    public ResponseEntity<String> setNewPassword(@RequestBody NewPasswordRequest request) {
        userService.updatePassword1(request);
        return ResponseEntity.ok("Mot de passe mis à jour avec succès.");
    }



}

