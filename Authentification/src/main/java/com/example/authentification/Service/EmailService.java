//Service responsable d’envoyer des e-mails.
package com.example.authentification.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
 // Injection du composant JavaMailSender permettant d'envoyer des e-mails
@Service
public class EmailService {

    @Autowired
    private JavaMailSender emailSender;
    @Autowired
    private JavaMailSender mailSender;

     // Méthode générique pour envoyer un email simple (destinataire + sujet + contenu)
    public void sendEmail(String to, String subject, String text) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject(subject);
        message.setText(text);
        mailSender.send(message);
    }
     // Méthode utilisée pour l'envoi d'un e-mail de réinitialisation de mot de passe
    public void sendEmail2(String to, String link) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Reset your password");
        message.setText("Click here : " + link);
        mailSender.send(message);
    }
    // tester l'envoi 
    public void sendTestEmail(String to) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Test Email");
        message.setText("Ceci est un e-mail de test.");
        mailSender.send(message);
    }
}
