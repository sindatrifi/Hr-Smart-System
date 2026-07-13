# 📌 Module Payslip — Documentation API (FR)

Ce document décrit l’API et l’exécution du **Module-Payslip** à partir du contrôleur fourni et du `docker-compose.yml`.

---



## 🧱 Dépendances (POM)
Java 17, Spring Boot 3.3.5, Spring Cloud 2023.0.3, Spring Web, Spring Security,
Spring Data JPA (PostgreSQL), OpenFeign, Eureka Client, Lombok, Devtools, JJWT (0.11.5).

---

# 📚 Endpoints — PayslipController (base path: `/payslips`)

- **POST** `/payslips/generate?month={1..12}&year=YYYY`  
  Générer **manuellement** les bulletins de paie pour **tous les employés** d’un mois/année.  
  - Requiert `month` et `year`.  
  - **200 OK**: message de succès.  
  - **400 Bad Request**: paramètres manquants ou `IllegalArgumentException`.  
  - **500 Internal Server Error**: autre erreur serveur.

- **GET** `/payslips?month={1..12}&year=YYYY`  
  Lister les bulletins d’un **mois/année** (retour: `List<PayslipDTO)`).

- **GET** `/payslips/{id}`  
  Récupérer un bulletin par **ID**.  
  - **200 OK** si trouvé, **404 Not Found** sinon.

- **DELETE** `/payslips/{id}`  
  Supprimer un bulletin.  
  - **204 No Content** en cas de succès.

> Endpoints de **création générale** et **mise à jour** sont **commentés** dans le contrôleur et donc **non exposés** actuellement.

---

