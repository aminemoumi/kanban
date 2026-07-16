# Stratégie CI/CD

## Objectifs

La CI/CD doit permettre de vérifier automatiquement que l'API Jaydee Kanban reste installable, testable et déployable. L'objectif est de réduire les erreurs manuelles, de détecter rapidement les régressions et de préparer une livraison reproductible.

## Déclencheurs

Le pipeline peut être lancé à chaque `push`, à chaque `pull request` vers la branche principale et lors de la création d'une `release`. Les pull requests servent à valider le code avant intégration. Les releases peuvent déclencher la construction de l'image Docker destinée à la production.

## Étapes principales

Les étapes recommandées sont l'installation des dépendances avec `npm ci`, l'exécution des tests avec `npm test -- --run`, la compilation TypeScript avec `npm run build`, puis la construction de l'image Docker. Le déploiement doit être séparé et lancé seulement après validation.

```yaml
name: ci
on: [push, pull_request]
jobs:
  api:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm test -- --run
      - run: npm run build
      - run: docker build -t jaydee-kanban-api .
```

## Secrets et validation

Les valeurs sensibles comme `MONGODB_URI` et `JWT_SECRET` doivent être stockées dans le gestionnaire de secrets de la plateforme CI/CD. Avant la production, il faut vérifier que les tests passent, que l'image Docker démarre correctement et que les variables d'environnement de production sont présentes.
