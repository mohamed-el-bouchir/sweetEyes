# Sweet Eyes

**Sweet Eyes** est une application d'imagerie médicale dédiée au dépistage et à l'évaluation de la rétinopathie diabétique à partir de photographies du fond d'œil, s'appuyant sur un modèle de classification **EfficientNet-B0** à 5 stades de sévérité.

> **État du projet (Fin Sprint 1 — MVP opérationnel) :** Le parcours complet de bout en bout est fonctionnel : le module `frontend/` (React/Vite), l'API `backend/` (FastAPI) et le modèle pré-entraîné **Retinal Triage EfficientNet-B0** (TensorFlow/Keras) sont intégrés et validés (`25/25` tests automatisés `pytest`, `eslint` et `vite build` sans erreur).

> **Avertissement clinique :** Sweet Eyes et son modèle EfficientNet-B0 sont conçus à des fins de recherche et d'aide à la décision. Ils ne sont **pas validés pour le diagnostic clinique** et ne remplacent en aucun cas l'avis d'un ophtalmologue ou d'un professionnel de santé qualifié.

## Architecture du dépôt

```text
sweetEyes/
├── backend/           # API FastAPI, intégration EfficientNet-B0, scripts IA & tests pytest
│   ├── app/
│   ├── models/        # Documentation modèle & empreinte SHA256 (poids .keras téléchargés localement)
│   ├── scripts/       # Vérification d'environnement, inférence et évaluation IA
│   └── tests/
├── frontend/          # Application web React (Vite)
├── docs/              # Documentation technique (contrat d'API) et suivi Scrum
│   ├── api_contract.md
│   ├── scrum/
│   │   └── definition-of-done.md
│   └── sprint-1/
│       ├── model-documentation.md
│       ├── model-testing.md
│       └── sprint-1-review.md
├── .gitignore
└── README.md
```

## Fonctionnalités principales

- **Page d'accueil (`/`)** : Présentation de Sweet Eyes, explication de la rétinopathie diabétique, échelle de sévérité en 5 stades, guide d'utilisation et spécifications du modèle.
- **Import et préparation d'image (`/analyze`)** :
  - Import d'images du fond d'œil (`image/*`) via sélecteur de fichiers ou glisser-déposer.
  - Recadrage rectangulaire interactif (`react-easy-crop`) avec contrôle du zoom et du format (`1:1`, `4:3`, `16:9`).
  - Rotation par pas de 90° (horaire et antihoraire).
  - Exportation côté client via `<canvas>` en `Blob`/`File` JPEG avant l'envoi.
- **Intégration API et affichage des résultats** :
  - Envoi `POST` en `multipart/form-data` (champ `image`) vers `${REACT_APP_API_URL}/predict`.
  - Indicateur de chargement, gestion des erreurs réseau/API et affichage du stade prédit (0 à 4) avec sa signification clinique et son score de confiance en pourcentage.

## Spécifications du modèle

| Paramètre | Valeur |
| :--- | :--- |
| Architecture | EfficientNet-B0 |
| Tenseur d'entrée | `224 x 224 x 3` RVB |
| Sortie | Softmax 5 classes (Stades 0 à 4) |
| Jeu d'entraînement | APTOS-2019 Blindness Detection |

### Échelle de sévérité clinique

| Stade | Libellé | Description clinique |
| :--- | :--- | :--- |
| `0` | Aucune RD | Aucune rétinopathie apparente |
| `1` | Légère | Rétinopathie diabétique non proliférante légère |
| `2` | Modérée | Rétinopathie diabétique non proliférante modérée |
| `3` | Sévère | Rétinopathie diabétique non proliférante sévère |
| `4` | Proliférante | Rétinopathie diabétique proliférante |

## Installation et lancement

### 1. Backend (FastAPI + Modèle IA)

#### Prérequis

- Python `3.10` à `3.12` *(recommandé pour la compatibilité `tensorflow-cpu==2.21.0`)*

#### Étapes

```bash
cd backend
python -m venv .venv
```

Activer l'environnement virtuel :

```powershell
# Windows (PowerShell)
.\.venv\Scripts\Activate.ps1
```

```bash
# macOS / Linux
source .venv/bin/activate
```

Installer les dépendances (FastAPI + TensorFlow/Keras) :

```bash
pip install -r requirements.txt
```

Télécharger les poids du modèle pré-entraîné (`efficientnetb0_finetuned_patched.keras`, ~23,4 Mo) dans `backend/models/` et vérifier son empreinte SHA-256 en suivant [`backend/models/README.md`](backend/models/README.md).

Démarrer le serveur :

```bash
uvicorn app.main:app --reload
```

- API : `http://localhost:8000`
- Documentation interactive (Swagger UI) : `http://localhost:8000/docs`

#### Vérifier l'environnement et lancer les tests backend

```bash
cd backend
python scripts/check_environment.py
python -m pytest -v
```

### 2. Frontend (React / Vite)

#### Prérequis

- Node.js >= 18
- npm >= 9

#### Étapes

```bash
cd frontend
npm install
```

#### Configuration

La configuration de l'endpoint est centralisée dans `frontend/src/config/api.js` et lit la variable d'environnement `REACT_APP_API_URL` (définie dans `frontend/.env` à partir de `frontend/.env.example`) :

```env
REACT_APP_API_URL=http://localhost:8000
```

#### Commandes

```bash
# Démarrer le serveur de développement (http://localhost:5173)
npm run dev

# Vérifier le code avec ESLint
npm run lint

# Générer le build de production
npm run build
```

## Documentation complémentaire

- **Contrat d'API (Frontend ↔ Backend)** : voir [`docs/api_contract.md`](docs/api_contract.md)
- **Definition of Done (Scrum)** : voir [`docs/scrum/definition-of-done.md`](docs/scrum/definition-of-done.md)
- **Bilan & validation Sprint 1** : voir [`docs/sprint-1/sprint-1-review.md`](docs/sprint-1/sprint-1-review.md)
- **Modèle IA & tests Sprint 1** : voir [`docs/sprint-1/model-documentation.md`](docs/sprint-1/model-documentation.md) et [`docs/sprint-1/model-testing.md`](docs/sprint-1/model-testing.md)
- **Détails backend** : voir [`backend/README.md`](backend/README.md)

## Contrat API FastAPI attendu (résumé)

- **Endpoint** : `POST /predict`
- **Requête** : `multipart/form-data` avec le champ fichier `image`
- **Réponse (`200 OK`)** :

```json
{
  "grade": 2,
  "confidence": 0.91
}
```
