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

### Exemple de réponse

```json
{
    "message": "Image successfully validated",
    "width": 224,
    "height": 224,
    "mode": "RGB"
}
```

Cette réponse est temporaire. La prédiction du stade et le score de confiance seront intégrés dans US04.

La validation actuelle vérifie la validité technique de l'image, mais ne garantit pas qu'il s'agit d'une image rétinienne.

## Tests

```bash
python -m pytest -v
```

Les neuf tests automatisés de validation des images sont fonctionnels.

## Technologies

- Python
- FastAPI
- Uvicorn
- Pillow
- Pytest