# Guide de déploiement

## Pré-requis

- Node.js 22 recommandé
- npm
- MongoDB local ou Docker
- Fichier `.env` créé à partir de `.env.example`

## Installation locale

```bash
npm install
cp .env.example .env
```

Puis adapter au minimum `MONGODB_URI`, `JWT_SECRET` et `CORS_ORIGIN`.

L'idée est d'avoir un fichier `.env` simple, lisible, et facile à réutiliser en local comme en production.

## Vérification avant lancement

```bash
npm test
npm run build
```

## Lancement local

```bash
npm run dev
```

## Lancement de production

```bash
npm run build
npm start
```

## Lancement avec Docker

```bash
docker build -t jaydee-kanban-api .
docker run --env-file .env -p 3000:3000 jaydee-kanban-api
```

## Lancement avec Docker Compose

```bash
docker compose up --build
```

## Mise à jour simple

```bash
git pull
npm install
npm test
npm run build
```

Si l'application est conteneurisée, reconstruire ensuite l'image avec `docker compose up --build -d`.

Cette procédure suffit pour relancer le projet proprement après une modification ou une mise à jour du code.
