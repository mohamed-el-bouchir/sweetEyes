# Contrat d'API — Sweet Eyes (Frontend ↔ Backend ↔ IA)

Ce document fixe le format exact des échanges entre le **Frontend (React / Vite)**, le **Backend (FastAPI)** et le **Module IA (EfficientNet-B0)** afin que toute l'équipe travaille sur la même interface.

---

## Configuration réseau & CORS

- **URL Backend (dev)** : `http://localhost:8000`
- **URL Frontend (dev)** : `http://localhost:5173` (et `http://127.0.0.1:5173`)
- **Variable d'environnement Frontend** : `REACT_APP_API_URL=http://localhost:8000` (lue dans `frontend/src/config/api.js`)
- **CORS autorisés côté Backend** : `http://localhost:5173`, `http://127.0.0.1:5173` (`GET`, `POST`)

---

## Endpoints

### 1. Vérification du serveur — `GET /`

Permet de vérifier que le serveur FastAPI est bien démarré.

- **Réponse `200 OK`** :

```json
{
  "message": "SweetEyes API is running"
}
```

---

### 2. Prédiction de la rétinopathie diabétique — `POST /predict`

Reçoit une photographie du fond d'œil, valide le fichier, exécute l'inférence du modèle IA et renvoie le stade estimé ainsi que son score de confiance.

- **Content-Type** : `multipart/form-data`
- **Champ fichier obligatoire** : `image`

#### Règles de validation d'image (`backend/app/services/image_service.py`)

| Contrainte | Règle | Code HTTP en cas d'échec |
| :--- | :--- | :--- |
| Fichier vide | Interdit | `400 Bad Request` (`"The image is empty"`) |
| Image invalide / corrompue | Vérifiée via Pillow | `400 Bad Request` (`"Invalid or corrupted image"`) |
| Taille maximale | `10 Mo` | `413 Content Too Large` (`"Image exceeds the 10 MB limit"`) |
| Résolution maximale | `20 000 000` pixels | `413 Content Too Large` (`"Image dimensions are too large"`) |
| Formats autorisés | `JPEG`, `PNG` | `415 Unsupported Media Type` (`"Unsupported image format"`) |
| Conversion interne | `RGB` avant inférence | — |

#### Réponse attendue par le Frontend (`200 OK`)

Contrat consommé par `frontend/src/services/predictionService.js` et défini par `PredictionResponse` :

```json
{
  "grade": 2,
  "confidence": 0.91
}
```

- `grade` (`int`) : entier compris entre `0` et `4`
  - `0` : Aucune RD
  - `1` : Légère
  - `2` : Modérée
  - `3` : Sévère
  - `4` : Proliférante
- `confidence` (`float`) : nombre décimal compris entre `0.0` et `1.0`

> **Note d'intégration :** tant que le modèle IA n'est pas encore chargé dans le service de prédiction, l'endpoint peut renvoyer `503 Service Unavailable` (`"AI model is not available"`).

#### Autres codes d'erreur possibles

| Code HTTP | Signification | Exemple de réponse |
| :--- | :--- | :--- |
| `422` | Champ `image` manquant dans la requête | Erreur de validation FastAPI |
| `500` | Erreur interne lors de l'inférence IA | `{"detail": "AI prediction failed"}` |
| `503` | Modèle IA non chargé / indisponible | `{"detail": "AI model is not available"}` |

---

## Interface interne Backend ↔ Module IA

Le modèle IA implémente l'interface `BaseModel` (`backend/app/models/base_model.py`) :

- **Entrée** : `image: PIL.Image.Image` (déjà validée et convertie en `RGB`)
- **Sortie** : dictionnaire compatible avec `PredictionResponse` :

```python
{"grade": 2, "confidence": 0.91}
```
