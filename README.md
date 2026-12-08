# Gourdy

Application mobile qui aide à boire assez d'eau, pensée pour fonctionner avec une gourde connectée. Projet YDays (Ynov).

> **Projet en cours de démarrage.** Le suivi de l'hydratation est en cours de test, les autres écrans arrivent ensuite.

## Avancement

- [x] Base de l'application : navigation et thème provisoire
- [ ] Hydratation : prises d'eau, objectif du jour, historique
- [ ] Dashboard de la semaine et rappels
- [ ] Gourde simulée (fin de la V1)
- [ ] Comptes et synchronisation
- [ ] Dashboard admin
- [ ] Vraie gourde en Bluetooth

Le détail est dans le [cahier des charges](docs/cahier-des-charges.md).

## Technologies

- **Application** : React Native, Expo (SDK 58), TypeScript
- **Données sur le téléphone** : SQLite
- **Comptes et synchronisation** : Supabase (à venir)

## Lancer l'application

Il faut Node.js, npm et un téléphone Android avec une version d'Expo Go compatible **SDK 58**.

```bash
cd apps/mobile
npm install
npx expo start
```

Connecter le téléphone au même Wi-Fi que l'ordinateur, puis scanner le QR code avec Expo Go.

- **Port 8081 déjà utilisé** : `npx expo start --port 19000`
- **« Project is incompatible with this version of Expo Go »** : vérifier la ligne « Supported SDK » dans les réglages d'Expo Go, puis installer la version SDK 58 depuis [expo.dev/go](https://expo.dev/go).

## Vérifier le code

Depuis `apps/mobile` :

```bash
npm run typecheck
npm run lint
npm test
```

## Organisation

```text
apps/mobile/   application Expo
docs/          documentation
```
