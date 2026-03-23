# Analyse de l'existant

## Structure observée

Le projet est une API REST en Node.js / TypeScript avec Express et MongoDB. La structure est déjà bien séparée avec des dossiers `config`, `models`, `routes`, `controllers` et `middlewares`, ce qui rend l'ensemble assez lisible. La validation est faite avec Zod, l'authentification avec JWT, et les tests déjà présents utilisent Vitest, Supertest et `mongodb-memory-server`.

## Risques et anomalies constatés

- Le build TypeScript incluait le dossier `tests/`, ce qui provoquait une erreur `TS6059` et générait des fichiers parasites dans le dépôt.
- Les tests de colonnes demandés dans le sujet n'étaient pas encore faits.
- Les dépendances de sécurité (`helmet`, `express-rate-limit`) étaient bien installées, mais pas encore activées dans l'application.
- Les livrables de mise en production n'étaient pas encore présents : `Dockerfile`, stratégie CI/CD, note sécurité, guide de déploiement et exemple d'environnement.
- Le logger de base de données affichait l'URI MongoDB complète, ce qui peut exposer des informations sensibles.

## Priorités avant mise en production

1. Corriger la chaîne de build et de test pour avoir un projet propre et exécutable.
2. Ajouter les tests demandés sur `GET /api/columns` et `POST /api/columns`.
3. Activer une vraie couche de sécurité côté Express et expliquer les limites.
4. Préparer un lancement reproductible avec Docker et une stratégie CI/CD simple.
5. Finir une documentation claire pour qu'une autre personne puisse lancer le projet sans aide.
