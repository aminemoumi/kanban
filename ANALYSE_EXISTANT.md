# Analyse de l'existant

## Structure technique

Le projet Jaydee Kanban est une API Node.js écrite en TypeScript. L'application repose sur Express pour exposer les routes HTTP et sur Mongoose pour communiquer avec MongoDB. Le point d'entrée est `src/main.ts`, qui démarre le serveur après la configuration Express définie dans `src/app.ts`. Les routes sont regroupées dans `src/routes/index.ts`, puis séparées par domaine : authentification, colonnes Kanban et ordres de fabrication.

Les modèles principaux sont `User`, `Column` et `OF`. Les contrôleurs contiennent la logique métier liée aux colonnes et aux ordres de fabrication. Les middlewares existants gèrent l'authentification JWT, la validation des données avec Zod et les erreurs globales.

## Dépendances et configuration

Les dépendances principales sont `express`, `mongoose`, `jsonwebtoken`, `bcryptjs`, `zod`, `cors`, `pino`, `helmet` et `express-rate-limit`. Les tests utilisent `vitest`, `supertest` et `mongodb-memory-server`.

Les variables d'environnement attendues sont `NODE_ENV`, `PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN` et `CORS_ORIGIN`. Elles sont validées au démarrage dans `src/config/env.ts`, ce qui évite de lancer l'application avec une configuration incomplète.

## Risques constatés

Le projet possède déjà une base saine, mais plusieurs points sont à surveiller avant une mise en production. Les routes métier sont protégées par JWT, mais l'application n'activait pas encore de middleware de sécurité global. Les tests des colonnes étaient incomplets alors que ce sont des routes importantes pour le fonctionnement du tableau Kanban. Le secret JWT doit aussi être géré hors du code source, par variable d'environnement ou secret CI/CD.

## Priorités avant production

Les priorités sont de compléter les tests d'intégration, d'activer les protections HTTP et la limitation de requêtes, de documenter clairement l'installation, puis de fournir un déploiement reproductible avec Docker. Il faut également vérifier que les secrets ne sont jamais versionnés et que la base MongoDB utilisée en production est sauvegardée régulièrement.
