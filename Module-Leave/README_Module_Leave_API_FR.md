# 📌 Module Leave — Documentation API (FR)

Ce fichier regroupe les endpoints de **tous les contrôleurs** du module Leave que vous avez fournis.
Les sections sont classées par contrôleur avec leur `base path`.

---

## ⚙️ Environnement (résumé)
- Application: `Leave-Module`
- Port: `8087`
- DB: PostgreSQL (URL, user, password)
- Eureka Client: activé
- Camunda (REST): `http://localhost:8080/engine-rest`, process key `Workflow_Conge`
- JWT / Email / RabbitMQ: configurables via `application.properties`

> Remplacez toutes les valeurs sensibles (mots de passe SMTP, secret JWT) par des secrets sécurisés en production.

---

# 📚 Endpoints par contrôleur

## 1) LeaveRequestController — base path: `/leave-requests`

- **POST** `/leave-requests`  
  Créer une **ou plusieurs** demandes de congé à partir d’un `LeaveRequestDTO`.  
  **Réponse**: `201 Created` + liste de `LeaveRequestDTO` créés.

- **GET** `/leave-requests`  
  Lister **toutes** les demandes (DTO).

- **GET** `/leave-requests/{id}`  
  Détails d’une demande (DTO).

- **GET** `/leave-requests/employee/{employeeId}`  
  Lister les demandes d’un **employé** (DTO).

- **GET** `/leave-requests/validated?employeeId={id}&startDate=YYYY-MM-DD&endDate=YYYY-MM-DD`  
  Lister les demandes **validées** d’un employé sur une **période** (DTO).

- **DELETE** `/leave-requests/{id}`  
  Supprimer une demande.


## 2) LeaveSoldController — base path: `/leaves`

- **GET** `/leaves/{employeeId}/type/{leaveTypeId}`  
  Récupérer le **solde** d’un employé pour un **type** de congé donné. (Retour: `LeaveSoldDTO`).

- **GET** `/leaves`  
  Lister tous les **soldes**.

- **GET** `/leaves/{id}`  
  Détails d’un solde.

- **POST** `/leaves`  
  Créer un solde (body: `LeaveSoldDTO`).

- **PUT** `/leaves/{id}`  
  Mettre à jour un solde.

- **DELETE** `/leaves/{id}`  
  Supprimer un solde.


## 3) LeaveTypeController — base path: `/leave-types`

- **GET** `/leave-types`  
  Lister **tous** les types de congés avec leur **solde** (DTO enrichi `LeaveTypeWithSoldDTO`).

- **GET** `/leave-types/{id}`  
  Détails d’un type (DTO enrichi).

- **POST** `/leave-types/with-sold`  
  Créer un type **avec solde initial** (transactionnel).

- **POST** `/leave-types`  
  Créer un type (type **seul**).

- **DELETE** `/leave-types/{id}`  
  Supprimer un type.


## 4) ManagerHistoryController — base path: `/manager-history`

- **GET** `/manager-history/{managerId}`  
  Historique des **tâches validées** par un **manager** (source Camunda History).


## 5) RhHistoryController — base path: `/rh-history`

- **GET** `/rh-history?taskKeys=a,b,c&decisionVariable=decisionRH`  
  Historique **RH** filtré par **clés de tâches** et **variable de décision**.


## 6) HistoryWorkflowLeaveController — base path: `/historyleaves`

- **GET** `/historyleaves`  
  Lister **tout l’historique**.

- **GET** `/historyleaves/{id}`  
  Détails d’un historique.

- **POST** `/historyleaves`  
  Créer un historique.

- **PUT** `/historyleaves/{id}`  
  Mettre à jour un historique.

- **DELETE** `/historyleaves/{id}`  
  Supprimer un historique.


## 7) ImputationController — base path: `/imputations`

- **GET** `/imputations`  
  Lister les imputations.

- **GET** `/imputations/{id}`  
  Détails d’une imputation.

- **POST** `/imputations`  
  Créer une imputation.

- **PUT** `/imputations/{id}`  
  Mettre à jour une imputation.

- **PUT** `/imputations/{id}/description`  
  Mettre à jour **uniquement** la description (body JSON: `{"description":"..."}` → `200 OK`).

- **DELETE** `/imputations/{id}`  
  Supprimer une imputation.

- **GET** `/imputations/user/{userId}`  
  Imputations d’un **utilisateur**.

- **GET** `/imputations/user/{userId}/invalid`  
  Imputations **invalides** d’un utilisateur.

- **GET** `/imputations/absences/user/{userId}?start=YYYY-MM-DD&end=YYYY-MM-DD`  
  Absences d’un **utilisateur** dans la période.

- **PUT** `/imputations/{id}/validate`  
  Marquer une imputation **validée**.

- **DELETE** `/imputations/user/{userId}/invalid`  
  Supprimer **toutes** les imputations invalides d’un utilisateur.

- **PUT** `/imputations/{id}/draft`  
  Marquer une imputation en **brouillon**.


## 8) WorkflowLeaveController — base path: `/api/workflows`

- **POST** `/api/workflows/{leaveRequestId}?processInstanceId={id}`  
  Créer/associer un **workflow** pour une demande donnée (Camunda).  
  **Réponse**: `201 Created` + `WorkflowLeave`.

- **PATCH** `/api/workflows/{processInstanceId}/status?status=...`  
  Mettre à jour le **statut** lié au process Camunda.  
  **Réponse**: `200 OK` + `WorkflowLeave` mis à jour.

- **GET** `/api/workflows/leave-requests/{leaveRequestId}`  
  Récupérer le **workflow** d’une demande.


---

# 🧱 Dépendances & versions (extraits POM)
- Java: **17**, Spring Boot: **3.3.5**
- Spring Web, Spring Data JPA, PostgreSQL
- Spring Security (+ JWT: `jjwt` 0.11.5)
- Spring Cloud: **2023.0.3** (Eureka Client, OpenFeign)
- Mail (SMTP), Lombok, Devtools (runtime)
- Camunda External Task Client: **7.21.0**

# ⚙️ Propriétés clés (extraits)
- `server.port=8087`
- `spring.datasource.url=jdbc:postgresql://localhost:5433/looyas-pfe`
- `camunda.rest-url=http://localhost:8080/engine-rest`
- `camunda.process.key=Workflow_Conge`
- `camunda.task.manager=UserTask_ValidationManager`
- `camunda.task.rh=UserTask_ValidationRH`
- Listes dynamiques: `camunda.task.keys`, `camunda.task.decision-keys`, `camunda.task.comment-keys`, `camunda.task.approve-statuses`, `camunda.task.reject-statuses`
- SMTP / JWT / RabbitMQ présents dans la config

> ⚠️ Ne versionnez jamais vos secrets (JWT, SMTP). Utilisez des variables d’environnement/ vault.

---

## ▶️ Démarrage rapide
```bash
mvn clean install
mvn spring-boot:run
```
Prérequis: PostgreSQL, Eureka et Camunda accessibles selon `application.properties`.

