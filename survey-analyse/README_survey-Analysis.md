
# 🧠📊 Module d’Analyse de Questionnaires — README (FR)

**Description :**  
Ce module analyse des réponses de questionnaires (Likert, choix, booléen, texte libre) pour produire des indicateurs de satisfaction par employé, ainsi que des causes positives/négatives/neutres. Il peut fonctionner **en mode API** (FastAPI) et/ou **asynchrone** via **RabbitMQ** pour s’intégrer à un backend Spring Boot.

---

## 🔌 Communication & Flux (RabbitMQ)

- **Queue d’entrée** : configurable (ex. `questionnaire_analysis_queue`). Le consumer lit des messages contenant un tableau `responses`, un `questionnaireId`, un `token` (Bearer) et éventuellement `initiatorUserId`.
- **Traitement** : chaque item `responses[]` est validé (type de question, poids, échelle) puis agrégé (pondération, normalisation) avec un modèle NLP (XLM-R) pour les réponses **texte**.
- **Queue de sortie** : les résultats sont publiés dans `nlp_save_results_queue` (durable) au format JSON.
- **Notification SSE** : en option, une notification est envoyée au backend (endpoint `SPRING_BOOT_PUSH_URL`) pour prévenir que l’analyse est terminée.

**Schéma simplifié :**

```
[RabbitMQ] --(responses, questionnaireId, token)--> [Consumer]
      [Consumer] --(résultats JSON)--> [RabbitMQ:nlp_save_results_queue]
      [Consumer] --(SSE push)-------> [Spring Boot /push?userId=...]
```

---

## 📦 Formats d’Entrée / Sortie

### 1) Message RabbitMQ attendu (exemple)

```json
{
  "questionnaireId": 42,
  "token": "Bearer eyJhbGci...",
  "initiatorUserId": 1001,
  "responses": [
    {
      "questionId": 1,
      "questionText": "Satisfaction globale",
      "questionType": "likert",
      "weight": 2.0,
      "answer": "Satisfait",
      "employeeId": 501,
      "scale_max": 5,
      "likert_labels": { "Très insatisfait": 1, "Insatisfait": 2, "Neutre": 3, "Satisfait": 4, "Très satisfait": 5 }
    },
    {
      "questionId": 2,
      "questionText": "Expliquez votre ressenti",
      "questionType": "text",
      "weight": 1.0,
      "answer": "Bon accompagnement mais délais parfois longs.",
      "employeeId": 501,
      "scale_max": 5
    },
    {
      "questionId": 3,
      "questionText": "Recommanderiez-vous l’entreprise ?",
      "questionType": "boolean",
      "weight": 1.0,
      "answer": "oui",
      "employeeId": 501,
      "scale_max": 2
    }
  ]
}
```

> 💡 Le consumer ajoute automatiquement `questionnaireId` dans chaque item avant l’analyse.

### 2) Upload API (alternative)

Via FastAPI, on envoie un **fichier `.json`** (multipart) contenant un **tableau d’objets** au même format que `responses[]` (avec `questionnaireId` présent dans chaque objet).

### 3) Résultat produit (par employé)

```json
[
  {
    "employeeId": 501,
    "questionnaireId": 42,
    "global_satisfaction_%": 76.67,
    "adjusted_satisfaction_%": 71.11,
    "dissatisfaction_score_%": 12.5,
    "satisfaction_causes": "Satisfaction globale (Score: 4/5); Recommanderiez-vous l’entreprise ? (Score: 2/2)",
    "dissatisfaction_causes": "Expliquez votre ressenti (Score: 1/3)",
    "neutral_causes": "Aucune cause significative"
  }
]
```

- `global_satisfaction_%` : agrégation pondérée de toutes les questions (normalisées sur l’échelle globale).  
- `adjusted_satisfaction_%` : pondération ajustée (réduit le poids des réponses « limite »).  
- `dissatisfaction_score_%` : agrégation pondérée des signaux négatifs.  
- `*_causes` : concaténation lisible des questions ayant influencé chaque indicateur.

---

## 🧮 Règles de calcul (résumé)

- **Types pris en charge** : `choice`, `likert`, `boolean`, `text`  
  - `choice` : réponse numérique entière ∈ [1..`scale_max`].  
  - `likert` : réponse texte mappée via `likert_labels` → score ∈ [1..`scale_max`].  
  - `boolean` : oui/vrai → 2 ; non/faux → 1 (échelle fixée à 2).  
  - `text` : analysée par **XLM-R** (classification binaire). On segmente les phrases par conjonctions (ex. « mais », « however »…), on infère une polarité **par segment**, puis on agrège **{1,2,3}** (1=négatif, 2=neutre, 3=positif).
- **Normalisation & pondération** :  
  - On convertit chaque score sur une **échelle globale** (`global_scale_max`, issue des questions `choice/likert` présentes).  
  - Agrégation par **poids** (colonne `weight`), avec garde-fous (poids ≤ 0 exclus).  
- **Indicateurs** :
  - `global_satisfaction_%` : moyenne pondérée normalisée (0–100).  
  - `adjusted_satisfaction_%` : réduit le poids des réponses « limites » (≈60% de l’échelle).  
  - `dissatisfaction_score_%` : pondère uniquement les signaux négatifs.  
  - `*_causes` : liste des libellés de questions + score (et mention « (limite) » ou « (neutre) » si applicable).

---

## ⚙️ Configuration

### 📥 Téléchargement du modèle XLM‑R (safetensors) — **obligatoire avant exécution**

Téléchargez le fichier de poids **`model.safetensors`** (parfois nommé `model.safetensor`) depuis le même lien Google Drive, puis placez‑le dans un dossier **`models/xlm_roberta_fina/`** à la racine du module.

**Lien Drive :**  
https://drive.google.com/drive/folders/1JD5-7IZ3QMFu0tBHEa6pwtkI2OtmG7xt?usp=sharing

#### Étapes rapides
1) Créer le dossier s’il n’existe pas :  
```bash
mkdir -p /xlm_roberta_final
```
2) Télécharger le poids depuis le lien Drive ci‑dessus et le **placer** dans `/xlm_roberta_final/` sous le nom **`model.safetensors`**.  
   - Si le téléchargement retourne une **archive** (ex. `.zip`), **décompressez** dans `/xlm_roberta_final/`.  
   - Si le nom diffère (`model.safetensor`), **renommez‑le** en `model.safetensors`.
3) Vérifier la structure finale :  
```
xlm_roberta_final/
   ├─ config.json                 # requis par Transformers
   ├─ tokenizer.json / vocab.*    # requis par Transformers
   └─ model.safetensors           # poids
```

> 💡 Le répertoire `xlm_roberta_fina/` doit être un **dossier Hugging Face valide** (fichiers `config.json`, tokenizer, etc.). `from_pretrained(model_path)` utilisera ce dossier pour charger le modèle.




> 🔎 **À ne pas confondre** avec le *fichier de configuration interne du modèle* (présent **dans** le dossier `model_path/`), généré par Transformers/HF (`config.json` du modèle). Ce dernier décrit l’architecture (têtes, couches, vocab, dtype…) et est chargé automatiquement lors du `from_pretrained(model_path)`.

---


