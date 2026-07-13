# Guide de Déploiement

## 1️⃣ Cloner le projet

Commencez par télécharger le projet depuis le dépôt GitHub :

```bash
git clone https://github.com/alworkforce-ai/HR-Platform
cd HR-Platform
git checkout microservice-dockerise
git pull origin microservice-dockerise
```

Vous pouvez aussi télécharger directement l’archive ZIP depuis :  
[https://github.com/alworkforce-ai/HR-Platform/tree/microservice-dockerise](https://github.com/alworkforce-ai/HR-Platform/tree/microservice-dockerise)

---

## 2️⃣ Installer les Requirements

### Cv-Parsing&Matching (IA)

- Nécessite **Poppler-24.08.0** et **Tesseract-OCR** (non inclus dans le dépôt).  
- Décompressez le ZIP et copiez les dossiers `Poppler-24.08.0` et `Tesseract-OCR` dans `Cv-Parsing&Matching (IA)`.  
- [Télécharger Poppler et Tesseract](https://drive.google.com/file/d/1UJ3WlgR97TD9H8y7snoeOOeh4zz9aUf5/view?usp=drive_link)

### Survey-Analyse

- Téléchargez **`model.safetensors`** depuis Google Drive et placez-le dans `/xlm_roberta_final/` à la racine du module.  
- [Accéder au modèle XLM-R](https://drive.google.com/drive/folders/1JD5-7IZ3QMFu0tBHEa6pwtkI2OtmG7xt?usp=sharing)

> Vérifiez que `survey-analyse/xlm_roberta_final/` contient tous les fichiers requis (`config.json`, tokenizer, etc.).

### Message-Model

- Téléchargez les trois fichiers de poids et placez-les dans `/models/` :  
  - `model_sentiment.pt`  
  - `model_emotion.pt`  
  - `model_topic.pt`  

- [Télécharger les poids secondaires](https://drive.google.com/drive/folders/1JD5-7IZ3QMFu0tBHEa6pwtkI2OtmG7xt?usp=sharing)

Structure finale :

```
models/
├─ model_sentiment.pt
├─ model_emotion.pt
├─ model_topic.pt
         
=
```

---

## 3️⃣ Installer Docker Desktop

1. Téléchargez **Docker Desktop** : [https://www.docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop)  
2. Installez-le selon votre système (Windows, macOS, Linux)  
3. Démarrez Docker Desktop et vérifiez son fonctionnement

---

## 4️⃣ Initialiser PostgreSQL et pgAdmin

### 4.1 Lancer PostgreSQL

```bash
docker-compose up postgresql
```

- Version : `PostgreSQL 17`
- Port hôte : `5433` → Port conteneur : `5432`
- Base : `looyas-pfe`
- Utilisateur : `postgres`
- Mot de passe : `admin`

### 4.2 Lancer pgAdmin 
Remarque : pgAdmin est une interface graphique (UI) pour PostgreSQL qui permet de gérer vos bases de données , d’exécuter des requêtes SQL, de visualiser les tables.

Pour lancer pgAdmin : 

```bash
docker-compose up  pgadmin
```

- Accès via : [http://localhost:5050](http://localhost:5050)  
- Email : `admin@admin.com`  
- Mot de passe pgAdmin : `admin` 
Donc dans le pgadmin on constate le serveur 'postgresql (compose)'
Pour se connecter au serveur 'PostgreSQL (Compose)' depuis pgAdmin, si la session est expirée ou si c’est la première connexion, il faut saisir le mot de passe suivant :  

> - Mot de passe : `admin`

### 4.3 Créer le schema et initialiser la base

```bash
docker-compose up db-script
```

- Exécute tous les fichiers `.sql`  dans `./db-init/`  

> Le volume `pgdata` assure la persistance des données même après arrêt des conteneurs.

---

## 5️⃣ Construire les images Docker

```bash
docker-compose build
```

---

## 6️⃣ Lancer l’application

```bash
docker-compose up
```
-Ainsi, tous les modules vont démarrer et l’application fonctionnera correctement.
---

## 7️⃣ Accéder à l’application

- Frontend : [http://localhost:3000](http://localhost:3000)  
- Eureka Server : [http://localhost:8761](http://localhost:8761)  
- pgAdmin : [http://localhost:5050](http://localhost:5050)

---

## 8️⃣ Comptes de test

Voici les comptes déjà créés pour les tests : 


| Employé       | Email                        | Mot de passe  | Rôle       |
|---------------|-------------------------------|---------------|------------|
| Sonia RH      | rh@example.com               | rh123         | RH         |
| Ahmed         | supermanager@example.com     | super123      | MANAGER    |
| Karim         | manager@example.com          | manager123    | MANAGER    |
| Ali           | employee@example.com         | emp123        | EMPLOYEE   |

