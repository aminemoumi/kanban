# Guide de déploiement

## Prérequis

- Node.js 20 LTS
- npm
- MongoDB local, MongoDB Atlas ou MongoDB via Docker
- Docker et Docker Compose pour le lancement conteneurisé

## Installation locale

Créer un fichier `.env` à partir de `.env.example`, puis renseigner les valeurs adaptées :

```bash
npm install
npm run dev
```

L'API démarre par défaut sur `http://localhost:3000`. Le point de contrôle `GET /health` permet de vérifier que le serveur répond.

## Tests

Les tests utilisent Vitest, Supertest et MongoDB Memory Server. Ils ne nécessitent pas de base MongoDB locale.

```bash
npm test -- --run
```

## Compilation et production locale

```bash
npm run build
npm start
```

La commande `npm start` lance le code compilé dans `dist/`.

## Exécution avec Docker

Construire l'image :

```bash
docker build -t jaydee-kanban-api .
```

Lancer l'API avec une base MongoDB existante :

```bash
docker run --env-file .env -p 3000:3000 jaydee-kanban-api
```

Lancer l'API et MongoDB ensemble :

```bash
docker compose up --build
```

## Mise à jour

Pour mettre à jour l'application, récupérer la dernière version du dépôt, installer les dépendances avec `npm ci`, exécuter les tests, compiler, puis reconstruire l'image Docker. En production, il faut prévoir une sauvegarde MongoDB avant toute mise à jour importante.
