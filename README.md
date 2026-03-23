# Jaydee Kanban API

API Express / TypeScript pour gérer un Kanban de production, avec authentification JWT, persistance MongoDB, tests d'intégration et préparation à la mise en production.

## Stack

- Node.js
- TypeScript
- Express
- MongoDB / Mongoose
- Zod
- Vitest + Supertest
- Docker

## Lancer le projet

```bash
npm install
cp .env.example .env
npm test
npm run build
npm run dev
```

Variables attendues dans `.env` :

```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/visiplus
JWT_SECRET=change-me-with-at-least-32-characters
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:3000
```

## Scripts

- `npm run dev` : démarrage en développement
- `npm run build` : compilation TypeScript
- `npm start` : démarrage production
- `npm test` : exécution des tests
- `npm run test:watch` : exécution des tests en mode watch

## Endpoints principaux

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/columns`
- `POST /api/columns`
- `GET /api/ofs`
- `POST /api/ofs`
- `PATCH /api/ofs/:id/move`
- `GET /health`

Les routes `/api/columns` et `/api/ofs` sont protégées par JWT.

## Sécurité mise en place

- `helmet` pour les en-têtes HTTP de sécurité
- `express-rate-limit` sur `/api`
- validation d'entrée avec Zod
- secret JWT exigé au démarrage
- suppression du log de l'URI MongoDB

## Déploiement et conteneurisation

```bash
docker build -t jaydee-kanban-api .
docker run --env-file .env -p 3000:3000 jaydee-kanban-api
```

Ou avec Docker Compose :

```bash
docker compose up --build
```

Le but ici est d'avoir un lancement simple, que ce soit en local ou dans un environnement plus proche de la production.

## Livrables du sujet

- `ANALYSE_EXISTANT.md`
- `CI_CD_STRATEGIE.md`
- `DEPLOYMENT_GUIDE.md`
- `NOTE_SECURITE.md`
- `Dockerfile`
- `docker-compose.yml`
- `.github/workflows/ci.yml`

## Rendu

  Romain Thillaye du Boullay

