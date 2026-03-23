# Stratégie CI/CD

## Objectifs

L'objectif de la CI/CD est d'automatiser les vérifications importantes, de limiter les régressions et de garder un déploiement propre et reproductible. Ici, le but n'est pas de faire une usine à gaz, mais un pipeline simple, clair et adapté à une API Node.js.

## Déclencheurs

- `push` sur `main` ou `master`
- `pull_request` pour vérifier chaque contribution avant fusion
- `release` publiée pour préparer une livraison de production

## Étapes du pipeline

1. Récupération du code
2. Installation des dépendances avec `npm ci`
3. Exécution des tests automatisés
4. Compilation TypeScript avec `npm run build`
5. Déploiement manuel ou automatisé selon l'environnement cible

## Exemple de pipeline GitHub Actions

```yaml
steps:
  - uses: actions/checkout@v4
  - uses: actions/setup-node@v4
    with: { node-version: 22, cache: npm }
  - run: npm ci
  - run: npm test
  - run: npm run build
```

## Secrets et validations

Les secrets ne doivent jamais être stockés dans le dépôt. Ils doivent être fournis par l'environnement d'exécution ou par les secrets GitHub Actions. Avant une mise en production, le pipeline doit au minimum vérifier que les tests passent, que le build fonctionne, que les variables d'environnement sont bien prévues et que le code a été relu avant fusion.
