# 📌 Module Project — Documentation API (FR)

Ce document regroupe les endpoints de **tous les contrôleurs** du module Project que vous avez fournis.
Les sections sont classées par contrôleur avec leur *base path* et une brève description.

---

## ⚙️ Environnement & dépendances (résumé)
- Application: `Project-Module`
- Port: `8082`
- DB: PostgreSQL (`jdbc:postgresql://localhost:5433/looyas-pfe`)
- Eureka Client: activé
- JWT / Email (SMTP) configurables
- Camunda (propriétés présentes côté config, si besoin d’intégration)
- Java: 17 — Spring Boot: 3.3.5 — Spring Cloud: 2023.0.1 — PostgreSQL

> Remplacez toutes les valeurs sensibles (mots de passe SMTP, secret JWT) par des secrets sécurisés en production.

---

# 📚 Endpoints par contrôleur

## 1) ClientController — base path: `/clients`

- **GET** `/clients`  
  Lister tous les clients (`ClientDTO`).

- **GET** `/clients/{id}`  
  Détails d’un client (`ClientDTO`).

- **POST** `/clients`  
  Créer un client (body: `ClientDTO`).

- **PUT** `/clients/{id}`  
  Mettre à jour un client (body: `ClientDTO`).

- **DELETE** `/clients/{id}`  
  Supprimer un client.


## 2) CommentController — base path: `/comments`


- **GET** `/comments/task/{taskId}`  
  Récupérer les commentaires liés à une tâche (`taskId`).

- **POST** `/comments`  
  Ajouter un commentaire (body: `CommentDTO`).

- **DELETE** `/comments/{id}`  
  Supprimer un commentaire.


## 3) PhaseController — base path: `/phases`

- **GET** `/phases`  
  Lister toutes les phases (`PhaseDTO`).

- **GET** `/phases/{id}`  
  Détails d’une phase.

- **GET** `/phases/project/{projectId}`  
  Lister les phases d’un projet donné.

- **POST** `/phases`  
  Créer une phase (body: `PhaseDTO`).

- **PUT** `/phases/{id}`  
  Mettre à jour une phase.

- **DELETE** `/phases/{id}`  
  Supprimer une phase.


## 4) ProjectController — base path: `/projects`

- **GET** `/projects`  
  Lister tous les projets (`ProjectDTO`).

- **GET** `/projects/{id}`  
  Détails d’un projet.

- **GET** `/projects/names-ids`  
  Récupérer la liste **nom + id** de tous les projets (`ProjectNameIdDTO`).

- **POST** `/projects`  
  Créer un projet (body: `ProjectDTO`).

- **PUT** `/projects/{id}`  
  Mettre à jour un projet (retour `200 OK` ou `404 Not Found`).

- **DELETE** `/projects/{id}`  
  Supprimer un projet.

- **GET** `/projects/absence`  
  Récupérer (ou créer si nécessaire) le **projet d’Absence**.


## 5) TaskController — base path: `/tasks`

- **GET** `/tasks`  
  Lister toutes les tâches (`TaskDTO1`).

- **GET** `/tasks/{id}`  
  Détails d’une tâche.

- **GET** `/tasks/phase/{phaseId}`  
  Lister les tâches d’une **phase**.

- **GET** `/tasks/project/{projectId}`  
  Lister les tâches d’un **projet**.

- **GET** `/tasks/phase/{phaseId}/roots`  
  Lister les **tâches racines** d’une phase (pas de parent).

- **GET** `/tasks/{parentTaskId}/subtasks`  
  Lister les **sous-tâches** d’une tâche parent.

- **GET** `/tasks/{id}/name`  
  Récupérer **uniquement** le nom d’une tâche.

- **GET** `/tasks/{taskId}/project-phase`  
  Récupérer l’identifiant **phase** et **projet** d’une tâche (`TaskPhaseProjectDTO`).

- **POST** `/tasks`  
  Créer une tâche (body: `TaskDTO1`).

- **PATCH** `/tasks/edit/{id}`  
  Mettre à jour des champs **éditables** de la tâche (retour `TaskDTO1`).

- **PATCH** `/tasks/{id}`  
  Mettre à jour le **temps réel** consommé d’une tâche (body: `TaskActualTimeUpdateDTO`).

- **GET** `/tasks/count/phase/{phaseId}`  
  Compter le **nombre de tâches** d’une phase.

- **DELETE** `/tasks/{id}`  
  Supprimer une tâche.


---


## 🚀 Démarrage rapide

```bash
mvn clean install
mvn spring-boot:run
```



## 🧩 Notes

- Les DTO indiqués (`ClientDTO`, `ProjectDTO`, `PhaseDTO`, `TaskDTO1`, `CommentDTO`, `ProjectNameIdDTO`, `TaskPhaseProjectDTO`, etc.) doivent correspondre aux modèles exposés par vos services.
- Le CORS est autorisé pour `http://localhost:4200` sur les **commentaires**.
- Si vous utilisez `docker-compose`, exposez les ports de la DB (5433), Eureka (8761) et du service (8082) et paramétrez les variables d’environnement en conséquence.

