# Note de sécurité

## Risques techniques identifiés

1. Une API Express exposée sans protection supplémentaire reste vulnérable au brute force et aux abus de requêtes, surtout sur les routes d'authentification.
2. Une configuration trop large du CORS ou une mauvaise gestion des secrets (`JWT_SECRET`, URI MongoDB) peut entraîner une exposition inutile ou une mauvaise configuration en production.

## Mesures mises en place

- `helmet` a été activé pour ajouter des en-têtes HTTP de protection.
- `express-rate-limit` a été activé sur `/api` pour éviter les abus les plus simples.
- Le log de l'URI MongoDB complète a été retiré pour éviter de laisser passer des informations sensibles dans les logs.
- Un `.env.example` a été ajouté pour cadrer la configuration minimale du projet.

## Limites actuelles

- Le projet ne gère pas encore de rôles ni d'autorisations fines selon les ressources.
- Le CORS peut rester trop large si `CORS_ORIGIN=*` est conservé en production.
- Le rate limiting reste global et assez simple ; un réglage plus précis par route sensible serait mieux.
- Les secrets doivent idéalement être gérés par l'environnement du serveur ou par un coffre de secrets.
