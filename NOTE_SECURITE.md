# Note de sécurité

## Risques identifiés

Le premier risque concerne l'accès non autorisé aux routes métier. Les colonnes et les ordres de fabrication représentent des données internes de production, donc les routes correspondantes doivent refuser les requêtes sans jeton JWT valide.

Le second risque concerne l'abus d'API. Sans limitation, un utilisateur ou un script peut envoyer un grand nombre de requêtes et dégrader la disponibilité du service.

## Mesures appliquées

L'application utilise déjà un middleware d'authentification JWT sur les routes protégées. Un appel sans en-tête `Authorization: Bearer <token>` sur `GET /api/columns` renvoie un code `401`.

Deux protections globales ont été ajoutées dans `src/app.ts` :

- `helmet`, pour renforcer les en-têtes HTTP retournés par Express ;
- `express-rate-limit`, pour limiter chaque client à 100 requêtes API par période de 15 minutes.

Ces middlewares sont centralisés dans `src/middlewares/security.middleware.ts`.

## Limites

Ces mesures ne remplacent pas une configuration complète de production. Le secret JWT doit être long, unique et stocké hors du dépôt. En production, il faudra aussi configurer précisément `CORS_ORIGIN`, activer HTTPS via un reverse proxy et surveiller les journaux d'erreurs.
