# Definition of Done (DoD) — Sweet Eyes

Une User Story ou tâche du Sprint Backlog est considérée comme **Terminée (Done)** uniquement lorsque tous les critères suivants sont satisfaits :

1. **Critères d'acceptation validés** : la fonctionnalité répond exactement aux critères décrits dans le ticket Jira.
2. **Branche & Pull Request propres** :
   - Le travail a été réalisé sur une branche dédiée (ex. `feature/SCRUM-XX-description` ou `chore/...`), jamais directement sur `main`.
   - Aucun fichier temporaire ou d'environnement (`.venv/`, `node_modules/`, `__pycache__/`, `.env`) n'est inclus dans le commit.
   - Une Pull Request a été relue et fusionnée dans `main`.
3. **Tests & qualité** :
   - Les tests backend (`python -m pytest -v` dans `backend/`) passent sans erreur.
   - Le lint frontend (`npm run lint` dans `frontend/`) passe sans erreur lorsqu'un fichier frontend est modifié.
4. **Intégration vérifiée** : les changements fonctionnent avec le reste de l'application sans provoquer de régression bloquante.
5. **Conformité & documentation** :
   - L'avertissement médical (outil d'aide à la décision, non clinique) et la confidentialité des images sont respectés.
   - Le `README.md` et/ou `docs/api_contract.md` sont mis à jour si le comportement ou les commandes ont changé.
