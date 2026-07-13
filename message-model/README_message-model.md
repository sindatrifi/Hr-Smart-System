🧠💬 Message-Model — README
DescriptionMessage-Model est une application d’analyse multi-tâches de messages (chat interne, Slack/Teams, etc.) qui prédit le Sentiment (Négatif/Neutre/Positif), l’Émotion (32 classes + regroupements généraux) et le Sujet/Thème (19 classes + regroupements généraux).Elle utilise XLM-Roberta comme backbone avec trois têtes de classification et fonctionne en batch via RabbitMQ dans un environnement dockerisé.

🏗️ Architecture & Code

Backbone : XLM-Roberta (Transformers) partagé entre les têtes sentiment, emotion, et topic.
Modèle : Classe MultiTaskClassifier (backbone + 3 couches Linear).
Tokenisation : XLMRobertaTokenizer, chargé depuis un cache joblib (models/sentiment_encoder.joblib) ou généré via regenerate.py à partir de from_pretrained(...).
Pipeline d’inférence :  
Chargement de config.json (chemins des modèles et encoders).  
Validation des colonnes requises (employee_id, employee_name, message_text).  
Initialisation du modèle et chargement des poids de 3 checkpoints (sentiment/émotion/sujet).  
Tokenisation (troncature/padding, max_length=64, batch size 32).  
Prédiction (Mixed Precision si GPU disponible), mapping vers libellés FR/EN et catégories générales.  
Calcul des pourcentages agrégés par employé.


Sortie :  
detailed_results : Liste des prédictions par message avec idTest (UUID).  
percentages : Pourcentages agrégés par employé.



Fichiers principaux :  

discussion.py : Modèle et fonction run_discussion.  
rabbit_consumer.py : Consumer RabbitMQ pour traiter les messages.  
regenerate.py : Génération des tokenizers pour l’inférence.


📦 Entrées / Sorties
Format d’entrée (message RabbitMQ)
{
  "responses": [
    { "employee_id": "1", "employee_name": "Alice", "message_text": "Très content du sprint, quelques retards." },
    { "employee_id": "2", "employee_name": "Bob", "message_text": "Problème de déploiement hier." }
  ]
}

Champs requis : employee_id, employee_name, message_text.
Sortie détaillée (par message)
{
  "idTest": "2e1c4...",
  "employeeId": "1",
  "employeeName": "Alice",
  "message": "Très content du sprint, quelques retards.",
  "sentiment": "Positive",
  "emotion": "Enthousiasme",
  "emotion_en": "Enthusiasm",
  "general_emotion": "Well-being Emotions",
  "topic": "Gestion de projet",
  "topic_en": "Project Management",
  "general_topic": "Work & Projects"
}

Agrégats en pourcentage (par employé)
{
  "employeeId": "1",
  "employeeName": "Alice",
  "sentimentPercentages": { "Negative": 0.0, "Neutral": 20.0, "Positive": 80.0 },
  "generalEmotionPercentages": { "Well-being Emotions": 75.0, "Distress Emotions": 25.0, "...": 0.0 },
  "generalTopicPercentages": { "Work & Projects": 60.0, "Technical & Tools": 40.0, "...": 0.0 }
}


🔌 Intégration RabbitMQ

Variables d’environnement (dans .env ou variables système) :  
RABBIT_URL : Ex. amqp://guest:guest@rabbitmq:5672/  
QUEUE_NAME : Ex. Discussion_queue


File d’entrée : QUEUE_NAME (durable).  
File de sortie : discussion_result_queue (durable).  
Déduplication : Hash SHA-256 du batch employee_data pour ignorer les doublons.  
QoS : prefetch_count=1.

Flux :  

Consomme un message JSON depuis QUEUE_NAME.  
Extrait employee_data (employee_id, employee_name, message_text).  
Génère un id_test (UUID) et appelle run_discussion.  
Publie les résultats dans discussion_result_queue.


📥 Préparation des poids des modèles
Vous devez télécharger les fichiers de poids suivants depuis Google Drive et les placer dans models/ avant de construire l’image Docker :  

model_sentiment.pt  
model_emotion.pt  
model_topic.pt

Lien Drive : https://drive.google.com/drive/folders/1JD5-7IZ3QMFu0tBHEa6pwtkI2OtmG7xt?usp=sharing

⚙️ Configuration
Structure du projet
message-model/
├─ models/
│  ├─ model_sentiment.pt
│  ├─ model_emotion.pt
│  ├─ model_topic.pt
│  ├─ sentiment_encoder.joblib  # Généré par regenerate.py
│  ├─ emotion_encoder.joblib    # Généré par regenerate.py
│  ├─ topic_encoder.joblib      # Généré par regenerate.py
├─ config.json
├─ .env
├─ requirements.txt
├─ discussion.py
├─ rabbit_consumer.py
├─ regenerate.py
├─ wait-for-rabbitmq.sh
├─ Dockerfile
├─ docker-compose.yml

config.json
{
  "data_path": "data/test.json",
  "model_paths": {
    "sentiment": "models/model_sentiment.pt",
    "emotion": "models/model_emotion.pt",
    "topic": "models/model_topic.pt",
    "sentiment_encoder": "models/sentiment_encoder.joblib",
    "emotion_encoder": "models/emotion_encoder.joblib",
    "topic_encoder": "models/topic_encoder.joblib"
  }
}

Note : La clé sentiment_encoder est requise pour la tokenisation. Les autres encoders sont facultatifs.
.env
RABBIT_URL=amqp://guest:guest@rabbitmq:5672/
QUEUE_NAME=Discussion_queue

requirements.txt
torch
transformers
aio-pika
pandas
numpy
joblib
python-dotenv
requests

Note : Ajoutez des versions spécifiques (ex. torch==2.0.1, transformers==4.31.0) si nécessaire.

🚀 Démarrer avec Docker
Prérequis

Docker Desktop installé sur macOS ou Windows.
Poids des modèles téléchargés dans models/.
RabbitMQ configuré (via docker-compose.yml ou un service existant).

Étapes

Configurer les fichiers :

Vérifiez config.json pour les chemins corrects.
Vérifiez .env pour RABBIT_URL et QUEUE_NAME.
Placez les fichiers de poids dans models/.


Construire l’image :
docker build -t message-model .



Lancez :
docker-compose up message-model 


Vérifier les logs :

Accédez à l’interface RabbitMQ : http://localhost:15672 (identifiants : guest:guest).
Vérifiez que les messages sont traités et publiés dans discussion_result_queue.



