# Sprint 1 — Review, Validation d'Intégration & Clôture

## Objectif du Sprint 1 (Sprint Goal)
Livrer un **MVP fonctionnel de bout en bout** permettant d'importer une photographie du fond d'œil dans l'interface web **Sweet Eyes**, de la transmettre au backend **FastAPI**, d'exécuter une véritable inférence avec le modèle pré-entraîné **Retinal Triage EfficientNet-B0**, et d'afficher le stade estimé (`0` à `4`) ainsi que le score de confiance.

**Statut du Sprint Goal :** ✅ **Atteint**

---

## Incrément livré (ce qui fonctionne dans `main`)

- **Modèle IA (`US01`)** : sélection, validation locale et documentation de `manudaza/retinal-triage-efficientnetb0` (`224 x 224 x 3` RGB, 5 classes, vérification SHA-256).
- **Backend FastAPI (`US02`, `US04`)** : validation stricte des images (`JPEG`/`PNG`, max 10 Mo, max 20M pixels, conversion RGB), architecture découplée (`BaseModel`, `PredictionService`, `PredictionResponse`), chargement automatique du modèle au démarrage (`lifespan`) et endpoint `POST /predict`.
- **Frontend React / Vite (`US02`, `US03`, `US05`, `US10`)** : page d'accueil, page d'analyse `/analyze`, éditeur de recadrage/rotation exportant en `224 x 224`, envoi vers `POST /predict`, affichage du stade prédit + confiance et avertissement clinique.
- **Intégration, Tests & Documentation** : nettoyage `.gitignore` Python, contrat d'API (`docs/api_contract.md`), *Definition of Done* (`docs/scrum/definition-of-done.md`), `README.md` complet (Windows + macOS/Linux) et suite de tests automatisés complète.

---

## Rapport de vérification technique (Fin Sprint 1)

Vérifié sur le commit `main` (`9f528de`, environnement Windows / Python `3.12.4`, TensorFlow `2.21.0`, Keras `3.12.4`, Node `v22.15.0`) :

| Vérification | Commande | Résultat |
| :--- | :--- | :--- |
| Intégrité modèle `.keras` | Vérification SHA-256 (`backend/models/SHA256SUMS`) | ✅ Valide |
| Environnement IA | `python scripts/check_environment.py` | ✅ OK (TensorFlow + Keras) |
| Tests backend complets | `python -m pytest -v` | ✅ **25 / 25 passés** |
| Qualité code Frontend | `npm run lint` (ESLint) | ✅ 0 erreur |
| Compilation Frontend | `npm run build` (Vite) | ✅ Réussi |

### Détail des 25 tests automatisés (`backend/tests/`)
- `test_image_upload.py` (**9 tests**) : validation d'images JPEG/PNG, fichiers vides, corrompus, trop lourds, mauvais format, dimensions excessives, champ manquant.
- `test_api_integration.py` (**9 tests**) : disponibilité `GET /`, sécurité CORS (`localhost:5173`, `127.0.0.1:5173`, rejet origine inconnue), présence CORS + `detail` sur erreur `400`, rejet champ `file` au lieu de `image` (`422`), rejet `GET /predict` (`405`), conversion images `RGBA` et niveaux de gris.
- `test_prediction.py` (**5 tests**) : service de prédiction, endpoint `/predict` avec modèle simulé, gestion modèle indisponible (`503`), erreur d'inférence (`500`) et sortie invalide.
- `test_ai_integration.py` (**2 tests**) : prédiction réelle avec `EfficientNetModel` et requête réelle `POST /predict` sur le modèle chargé.

---

## Rétrospective Sprint 1 & Niko-Niko Calendar (à compléter en équipe)
- **Climat d'équipe (Niko-Niko Calendar)** : *(résumer ici la tendance de la semaine)*
- **Ce qui a bien fonctionné** : découpage en branches/PRs claires, contrat d'API respecté entre Frontend/Backend/IA, MVP livré dès le Sprint 1.
- **Axes d'amélioration pour le Sprint 2** : *(ex. vérifier le `.gitignore` avant chaque commit, mettre à jour Jira et le Niko-Niko chaque jour, commencer `US06`–`US09` dès le Jour 1)*.
