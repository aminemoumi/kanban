# Jaydee Kanban API

API interne de suivi Kanban pour l'entreprise Jaydee. Le projet expose des routes Express permettant de gérer l'authentification, les colonnes du tableau et les ordres de fabrication. La base de données utilisée est MongoDB avec Mongoose.

Version : 1.0.0  
Auteur : Amine Moumi

## Stack technique

- Node.js 20
- TypeScript
- Express
- MongoDB / Mongoose
- JWT pour l'authentification
- Vitest, Supertest et MongoDB Memory Server pour les tests
- Docker pour le déploiement reproductible

## Structure

```text
src/
  app.ts                  Configuration Express
  main.ts                 Point d'entrée de l'application
  config/                 Environnement, base de données, logger
  controllers/            Logique des routes métier
  middlewares/            Authentification, validation, sécurité, erreurs
  models/                 Schémas Mongoose
  routes/                 Routes API
tests/                    Tests d'intégration
```

## Variables d'environnement

Créer un fichier `.env` à partir de `.env.example`.

```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/visiplus
JWT_SECRET=your-super-secret-jwt-key-at-least-32-characters-long
JWT_EXPIRES_IN=7d
CORS_ORIGIN=*
```

## Installation locale

```bash
npm install
npm run dev
```

L'API est disponible sur `http://localhost:3000`. Le point `GET /health` permet de vérifier que le serveur fonctionne.

## Tests

```bash
npm test -- --run
```

Les tests utilisent une base MongoDB en mémoire. Ils vérifient notamment l'authentification, les routes principales et les routes `GET /api/columns` et `POST /api/columns`.

## Production locale

```bash
npm run build
npm start
```

## Docker

Construire l'image :

```bash
docker build -t jaydee-kanban-api .
```

Lancer avec Docker Compose :

```bash
docker compose up --build
```

Le fichier `docker-compose.yml` lance l'API et une base MongoDB associée.

## Sécurité

Les routes métier sont protégées par JWT. Une requête sans jeton sur une route protégée renvoie `401`.

Deux protections ont été ajoutées :

- `helmet` pour renforcer les en-têtes HTTP ;
- `express-rate-limit` pour limiter les abus de requêtes sur `/api`.

Les secrets comme `JWT_SECRET` et `MONGODB_URI` ne doivent pas être versionnés. Ils doivent être stockés dans des variables d'environnement ou dans le gestionnaire de secrets de la plateforme CI/CD.

## Documentation livrée

- `ANALYSE_EXISTANT.md` : analyse courte de la structure, des risques et des priorités.
- `CI_CD_STRATEGIE.md` : stratégie de pipeline CI/CD.
- `DEPLOYMENT_GUIDE.md` : procédure d'installation, tests, Docker et mise à jour.
- `NOTE_SECURITE.md` : risques identifiés et mesures appliquées.

## Commandes utiles

```bash
npm install
npm run dev
npm test -- --run
npm run build
npm start
docker compose up --build
```
