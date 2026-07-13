# 🔐 Microservice Authentification

## 🚀 Aperçu
Le microservice **Authentification** gère :
- l’authentification / autorisation via **Spring Security** & **JWT** ;
- l’inscription et la connexion ;
- la gestion des mots de passe (réinitialisation par email, mise à jour) ;
- l’enregistrement auprès d’**Eureka** (Service Discovery) ;
- la persistance des données dans **PostgreSQL**.

---

## ⚙️ Stack technique
- **Java 17**, **Spring Boot 3.3.5**
- Spring Security, JWT (jjwt 0.11.5)
- Spring Data JPA (PostgreSQL)
- Spring Cloud Netflix **Eureka Client**
- Spring Boot Starter Mail
- Hibernate Validator
- Maven, Docker / Docker Compose

---

## 🔑 Endpoints (exemples)
> Les chemins exacts dépendent de vos contrôleurs/DTO. À adapter selon votre code.

### Auth
- `POST /auth/login` → Authentifie un utilisateur et renvoie un **JWT**
- `POST /auth/register` → Inscription d’un nouvel utilisateur

### Mot de passe
- `POST /auth/reset-password1` → Envoi d’un email avec lien de réinitialisation
- `PUT /auth/modifier/{email}` → mpodifier à mot de passe
---

## 🛠️ Build & Run

### Maven
```bash
mvn clean package -DskipTests
java -jar target/Authentification-0.0.1-SNAPSHOT.jar
```
Application : `http://localhost:8086` (selon votre config).



### Docker Compose
Le `docker-compose.yml` peut inclure :
- **auth-service** (ce microservice)
- **auth-db** (PostgreSQL)
- **eureka-server** (optionnel)

```bash
docker compose up -d
```

---

## 🔐 Variables d’environnement (exemples)
| Variable | Description | Exemple |
|---|---|---|
| `SPRING_DATASOURCE_USERNAME` | User DB | `postgres` |
| `SPRING_DATASOURCE_PASSWORD` | Pass DB | `mustapha` |
| `EUREKA_CLIENT_SERVICEURL_DEFAULTZONE` | Eureka | `http://eureka-server:8761/eureka/` |
| `JWT_SECRET` | Clé JWT | `change-me-super-secret` |

> ⚠️ Ne committez pas vos secrets. Utilisez des variables d’environnement / vault.

---

## 📧 Email (exemple de config)
```properties
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

---

## 🧩 Notes
- Pensez à ajouter des **roles/authorities** au JWT.

- Ajoutez des **tests** pour valider l’auth et les filtres.

