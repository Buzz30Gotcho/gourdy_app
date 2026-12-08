# Gourdy, application mobile

React Native, Expo et TypeScript. Le périmètre est décrit dans [le cahier des charges](../../docs/cahier-des-charges.md).

```bash
npm install
npm run android     # ouvre l'app sur un émulateur ou un téléphone branché
npm run typecheck   # vérifie les types
npm run lint        # vérifie le code
npm test            # lance les tests
```

- `src/app` : écrans, un fichier par onglet
- `src/components` : éléments réutilisables
- `src/constants/theme.ts` : couleurs et espacements
