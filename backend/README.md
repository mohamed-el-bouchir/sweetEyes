# SweetEyes — Backend

Backend API développée avec FastAPI pour le projet SweetEyes.

## Installation

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Lancement du serveur

```bash
uvicorn app.main:app --reload
```

- API : http://localhost:8000
- Documentation Swagger : http://localhost:8000/docs

## US02 — Importer une image rétinienne

### Endpoint

`POST /predict`

- Format : `multipart/form-data`
- Paramètre obligatoire : `image`

### Règles de validation

- Formats acceptés : JPEG et PNG.
- Taille maximale : 10 Mio.
- Nombre maximal de pixels : 20 millions.
- Vérification de l'intégrité de l'image.
- Conversion de l'image en RGB.

### Fonctionnalités réalisées

- Réception des images avec FastAPI.
- Lecture du contenu binaire des fichiers.
- Validation et traitement des images avec Pillow.
- Configuration de CORS pour la communication avec le frontend React.
- Traitement des images sans stockage permanent.

La validation actuelle vérifie la validité technique de l'image,
mais ne garantit pas qu'il s'agit d'une image rétinienne.

## US04 — Analyser une image avec le modèle IA

### Phase 1 — Architecture indépendante du modèle

Le backend est conçu pour intégrer différents modèles IA
sans modifier la logique principale de prédiction.

### Fonctionnalités réalisées

- Création du schéma de réponse `PredictionResponse`.
- Création d'une interface abstraite `BaseModel`.
- Implémentation du service `PredictionService`.
- Injection de dépendances.
- Gestion des erreurs de prédiction.
- Intégration avec l'endpoint `/predict`.
- Tests automatisés avec des modèles simulés.

### Format de réponse attendu

```json
{
    "grade": 2,
    "confidence": 0.95
}
```

- `grade` : stade prédit, compris entre 0 et 4.
- `confidence` : score de confiance du modèle, compris entre 0 et 1.

Cet exemple représente une réponse simulée utilisée dans les tests.

### Gestion des erreurs

| Code HTTP | Description |
|----------|-------------|
| 200 | Prédiction réussie |
| 400 | Image vide, invalide ou corrompue |
| 413 | Taille ou dimensions excessives |
| 415 | Format non supporté |
| 422 | Image manquante |
| 500 | Erreur de prédiction |
| 503 | Modèle IA indisponible |

En l'absence d'un modèle réel, l'API retourne :

```json
{
    "detail": "AI model is not available"
}
```

Les modèles simulés sont utilisés uniquement dans les tests.

### Phase 2 — À réaliser

- Installation du framework IA approprié.
- Chargement du modèle IA sélectionné.
- Prétraitement des images selon les exigences du modèle.
- Exécution réelle de l'inférence.
- Extraction du stade prédit et du score de confiance.
- Évaluation des performances du modèle.
- Validation de l'intégration avec le frontend.

## Architecture du backend

```text
backend/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   └── prediction.py
│   ├── models/
│   │   ├── __init__.py
│   │   └── base_model.py
│   └── services/
│       ├── __init__.py
│       ├── image_service.py
│       └── prediction_service.py
├── tests/
│   ├── test_image_upload.py
│   └── test_prediction.py
├── requirements.txt
└── README.md
```

## Tests

Pour exécuter l'ensemble des tests automatisés :

```bash
python -m pytest -v
```

### US02 — Validation des images

- Image JPEG valide.
- Image PNG valide.
- Fausse image.
- Image vide.
- Fichier trop volumineux.
- Format non supporté.
- Image manquante.
- Image corrompue.
- Dimensions excessives.

### US04 — Prédiction

- Test unitaire du service de prédiction.
- Test d'intégration de l'endpoint `/predict`.
- Test d'indisponibilité du modèle.
- Test d'échec de l'inférence.
- Test de résultat de prédiction invalide.

**Total : 14 tests automatisés (9 pour US02 et 5 pour US04).**

## Technologies

- Python
- FastAPI
- Uvicorn
- Pillow
- Pydantic
- Python-multipart
- Pytest
- HTTPX

## Principes de conception

- Separation of Concerns (SoC).
- Dependency Inversion Principle (DIP).
- Dependency Injection (DI).
- Don't Repeat Yourself (DRY).
- Loose Coupling.

## État actuel du backend

- [x] US02 — Importation et validation des images.
- [x] US04 — Phase 1 : Architecture indépendante du modèle.
- [ ] US04 — Phase 2 : Intégration du modèle IA réel.

Le backend est actuellement prêt à intégrer le modèle IA
qui sera sélectionné dans US01.