# Gourdy : cahier des charges de l'application

Version 0.1, 8 décembre 2026. Document de départ, à relire avec l'équipe avant de coder.

Trois niveaux de certitude :

- **Décidé** : validé, on construit dessus.
- **Proposé** : choix par défaut, appliqué sauf objection de l'équipe.
- **À confirmer** : il manque une information. Tout est regroupé en section 14.

Sauf mention contraire, le contenu de ce document est **proposé**.

## 1. Le projet

Gourdy est un projet YDays (Ynov) : une gourde connectée et une application mobile qui aide à boire assez d'eau.

Objectifs connus :

- synchroniser la gourde et l'application en temps réel ;
- envoyer des rappels d'hydratation personnalisés ;
- afficher un dashboard hebdomadaire ;
- atteindre 1 000 inscrits sur la liste d'attente.

### Périmètre

| Élément | Dans ce repo ? |
|---|---|
| Application mobile | Oui |
| Base de données et comptes (Supabase) | Oui |
| Dashboard admin web | Oui, après l'application |
| Boutique WordPress gourdy.store | Non, projet séparé |
| Électronique et firmware de la gourde | Non |

### Utilisateurs

- **Utilisateur avec gourde** : ses prises d'eau sont enregistrées automatiquement.
- **Utilisateur sans gourde** : il saisit ses prises à la main. L'application doit rester utile dans ce cas.
- **Administrateur** : membre de l'équipe Gourdy, utilise le dashboard web.

## 2. Priorités

**V1 : indispensable**

- Saisie manuelle d'une prise d'eau
- Objectif quotidien et progression du jour
- Historique, correction et suppression d'une prise
- Dashboard hebdomadaire
- Rappels personnalisés
- Gourde simulée
- Fonctionnement complet sans internet

**V2 : ensuite**

- Compte utilisateur, sauvegarde et synchronisation Supabase
- Export et suppression des données
- Dashboard admin

**V3 : selon le matériel et le temps**

- Vraie gourde en Bluetooth
- Version iOS
- Séries de jours réussis, badges
- Notifications envoyées par l'équipe

**Hors périmètre** : conseil médical, réseau social, paiement dans l'application, montre connectée.

## 3. Fonctionnalités mobiles

### 3.1 Premier lancement

1. Présentation courte.
2. Choix de l'objectif quotidien, avec une valeur proposée modifiable.
3. Heures de réveil et de coucher, pour ne pas envoyer de rappel la nuit.
4. Explication des rappels, puis demande d'autorisation de notification.
5. Association d'une gourde, ou « plus tard ».

L'application s'utilise sans compte. En V2, créer un compte rattache les données déjà présentes sur le téléphone.

**Critère** : on peut tout passer et arriver sur l'accueil avec des réglages par défaut.

### 3.2 Accueil

- Quantité bue aujourd'hui, objectif et pourcentage.
- Ajout rapide : 150, 250 et 500 ml, ou quantité libre.
- Liste des prises du jour.
- État de la gourde : connectée, déconnectée ou absente.

**Critères** : un ajout rapide se fait en un appui, s'affiche immédiatement et fonctionne en mode avion.

### 3.3 Prises d'eau

- Ajouter, modifier (quantité et heure) et supprimer.
- Quantité acceptée : de 1 à 3 000 ml. Pas de date future.
- Chaque prise garde son origine : manuelle, gourde ou simulée.

### 3.4 Objectif quotidien

- L'utilisateur choisit librement sa valeur, 2 000 ml proposés par défaut.
- Changer l'objectif s'applique à partir du jour même et ne modifie pas les jours passés.
- Pas de calcul selon le poids, l'âge ou la santé en V1 : cela évite de collecter des données sensibles et de donner un conseil médical.

### 3.5 Rappels

- Activation ou désactivation globale.
- Plage horaire, jours et intervalle (par exemple toutes les 2 heures).
- Pas de rappel quand l'objectif du jour est atteint.
- Une prise récente repousse le rappel suivant.
- Rappels programmés sur le téléphone, donc sans internet.

**Limites** : Android peut retarder une notification pour économiser la batterie. iOS limite le nombre de notifications programmées à l'avance (64) : on planifie quelques jours et on replanifie à chaque ouverture ou prise. Une prise non encore synchronisée avec l'application ne peut pas annuler un rappel.

**Critère** : si l'autorisation est refusée, l'application l'explique et propose d'ouvrir les réglages.

### 3.6 Dashboard hebdomadaire

- Un graphique du lundi au dimanche avec le repère de l'objectif.
- Total, moyenne par jour et nombre de jours réussis.
- Navigation vers les semaines précédentes.
- Détail d'un jour au toucher.

La moyenne de la semaine en cours ne compte pas les jours à venir.

### 3.7 Gourde

- Rechercher, associer, renommer et dissocier.
- État de connexion, dernière synchronisation, batterie si la gourde la fournit.
- Messages clairs : Bluetooth éteint, autorisation refusée, gourde introuvable, connexion perdue.

### 3.8 Compte (V2)

- Inscription et connexion par e-mail et mot de passe, vérification de l'e-mail, mot de passe oublié.
- Déconnexion : prévenir si des données ne sont pas encore envoyées, puis effacer les données locales du compte.
- Export des données et suppression définitive du compte depuis l'application.

### 3.9 Réglages

Objectif, rappels, gourde, compte, thème clair ou sombre, confidentialité, mentions légales, version.

## 4. Écrans

| Écran | Version |
|---|---|
| Premier lancement | V1 |
| Accueil | V1 |
| Ajout et modification d'une prise | V1 |
| Semaine et détail d'un jour | V1 |
| Gourde et association | V1 (simulée) |
| Réglages et rappels | V1 |
| Inscription, connexion, mot de passe oublié | V2 |
| Gestion du compte et des données | V2 |

Chaque écran prévoit les états chargement, vide, erreur et hors ligne. La navigation comporte quatre onglets : Accueil, Semaine, Gourde, Réglages.

Les maquettes Figma priment sur cette liste pour l'apparence et la disposition. Tout écart de fonctionnalité est à discuter.

## 5. Choix techniques

| Besoin | Choix | Statut |
|---|---|---|
| Application | React Native, Expo, TypeScript | Décidé |
| Base en ligne et comptes | Supabase | Décidé |
| Base dans le téléphone | SQLite (`expo-sqlite`) | Décidé |
| Hébergement Supabase | Région de l'Union européenne | Proposé |
| Première plateforme | Android | Proposé |
| Navigation | Expo Router | Proposé |
| Rappels | `expo-notifications` | Proposé |
| Bluetooth | `react-native-ble-plx` | Proposé, V3 |
| Dashboard admin | React, Vite, TypeScript | Proposé |
| Tests | Jest et React Native Testing Library | Proposé |

Le Bluetooth ne fonctionne pas dans l'application Expo Go : il faudra un « development build », c'est-à-dire notre propre version de test de l'application.

### Organisation du repo

```text
apps/
  mobile/        application Expo
  admin/         dashboard web (V2)
supabase/
  migrations/    structure de la base et règles d'accès
  functions/     opérations sensibles côté serveur
docs/            documentation
```

### Principe général

```text
Saisie manuelle ─┐
                 ├─> SQLite ──> écrans et rappels
Gourde ──────────┘     │
                       └─ synchro quand internet est là ─> Supabase ─> admin
```

Les écrans lisent toujours SQLite, jamais Supabase directement.

## 6. Données

### Tables Supabase

**`profiles`** : `id` (compte), `display_name` facultatif, `timezone`, `created_at`, `updated_at`.

**`drinks`** (prises d'eau)

| Champ | Rôle |
|---|---|
| `id` | UUID créé sur le téléphone, évite les doublons |
| `user_id` | Propriétaire |
| `amount_ml` | Quantité, entier |
| `drunk_at` | Date et heure en UTC |
| `local_date` | Jour vécu par l'utilisateur, stable même s'il voyage |
| `source` | `manual`, `bottle` ou `simulated` |
| `bottle_id` | Gourde d'origine, facultatif |
| `bottle_event_id` | Identifiant de l'événement de la gourde, facultatif |
| `created_at`, `updated_at` | Suivi, `updated_at` est fixé par le serveur |
| `deleted_at` | Marque une suppression à synchroniser |

**`goals`** : `id`, `user_id`, `amount_ml`, `effective_from`, `updated_at`. Une ligne par changement, pour conserver l'historique.

**`reminder_settings`** : `user_id`, `enabled`, `start_time`, `end_time`, `interval_minutes`, `days`, `updated_at`.

**`bottles`** : `id`, `user_id`, `name`, `hardware_id`, `capacity_ml`, `last_synced_at`, `updated_at`, `deleted_at`.

**`admins`** : `user_id`, `created_at`. Aucun utilisateur ne peut s'y ajouter depuis une application.

**`admin_logs`** : `id`, `admin_id`, `action`, `target_id`, `created_at`.

### Dans SQLite

Les mêmes données utiles à l'utilisateur, sans les tables admin, plus :

- `sync_queue` : modifications à envoyer, nombre d'essais et dernière erreur ;
- `sync_state` : position de la dernière récupération.

## 7. Synchronisation (V2)

1. La modification et son entrée dans `sync_queue` sont enregistrées ensemble dans SQLite.
2. L'envoi part à l'ouverture, au retour du réseau et après une modification.
3. L'envoi est un « upsert » : le même `id` envoyé deux fois ne crée qu'une ligne.
4. L'entrée quitte la file après confirmation de Supabase.
5. En cas d'échec réseau, nouvel essai avec un délai croissant.
6. L'application récupère ensuite les changements des autres appareils.

**Conflits** : la dernière modification reçue par le serveur gagne. Une suppression l'emporte sur une modification.

**Critères** : dix prises ajoutées en mode avion arrivent une seule fois dans Supabase ; fermer l'application pendant l'envoi ne perd rien ; les données de deux comptes ne se mélangent jamais.

## 8. Connexion à la gourde

État actuel : le fournisseur ne donne ni SDK ni protocole, et la présence du Bluetooth dans le prototype n'est pas vérifiée. L'application ne doit donc pas dépendre de la gourde réelle.

Une interface commune `BottleService` couvre la recherche, la connexion, la déconnexion, l'état et la réception des prises. Elle a deux versions :

- **`MockBottle`** : gourde simulée, pour développer et faire la démo. Elle simule aussi les pannes et les déconnexions.
- **`BleBottle`** : vraie gourde, écrite seulement quand le protocole est compris.

### Étapes pour le matériel

1. Scanner le prototype avec nRF Connect for Mobile.
2. S'il est visible, relever ses services et observer les valeurs en buvant ou en versant.
3. S'il n'est pas exploitable, choisir entre un modèle documenté et un prototype ESP32 (petite carte électronique avec Bluetooth).

À découvrir : la gourde mesure-t-elle un volume ou un niveau, garde-t-elle un historique hors connexion, a-t-elle une horloge, distingue-t-elle boire et vider ? Sans mémoire interne, les prises faites loin du téléphone seront perdues.

Dans la démo, une gourde simulée est toujours présentée comme telle.

## 9. Dashboard admin (V2)

Utile pour suivre le projet et aider les utilisateurs, mais pas nécessaire au fonctionnement de l'application. En attendant, l'interface de Supabase suffit à l'équipe technique.

### Contenu

- **Vue d'ensemble** : inscrits, nouveaux inscrits, utilisateurs actifs par semaine, gourdes associées.
- **Utilisateurs** : recherche par e-mail, date d'inscription, dernière activité, désactivation et suppression avec confirmation.
- **Gourdes** : nombre associé et dernière synchronisation.
- **Usage** : statistiques d'hydratation globales et anonymes.
- **Journal** : actions sensibles des administrateurs.
- **Liste d'attente** : progression vers 1 000, seulement si on peut récupérer les inscrits depuis leur outil actuel.

### Règles

- Application web séparée, jamais incluse dans l'application mobile.
- Accès réservé aux comptes présents dans `admins`, avec double authentification.
- Droits contrôlés par le serveur, pas seulement en cachant des boutons.
- Un admin ne consulte pas le détail des prises d'une personne.
- Pas de statistique d'hydratation sur un groupe trop petit pour rester anonyme.
- Les données simulées sont exclues des statistiques.

Un seul rôle admin au départ.

## 10. Sécurité et vie privée

### Sécurité

- Règles d'accès Supabase (RLS) sur toutes les tables : chacun ne lit et ne modifie que ses données.
- La clé secrète Supabase reste côté serveur, jamais dans le mobile, l'admin ou Git.
- Session mobile conservée dans un stockage sécurisé.
- Désactivation et suppression de compte exécutées dans une fonction serveur.
- Aucune donnée personnelle dans les journaux techniques.

### RGPD

- Collecter le minimum : pas de poids, d'âge, de maladie ni de localisation.
- Les habitudes d'hydratation peuvent, selon leur usage, être considérées comme des données de santé : les traiter avec prudence et faire valider ce point.
- Expliquer quelles données sont collectées, pourquoi, où et combien de temps.
- Permettre l'accès, la correction, l'export et la suppression.
- Définir les durées de conservation et le responsable du traitement.
- Pas de publicité ni de revente de données.

Avant une publication sur les stores : politique de confidentialité en ligne, déclaration des données, suppression de compte dans l'application et page web de demande de suppression (exigée par Google Play).

## 11. Qualité

- **Langue** : français, textes regroupés pour faciliter une traduction.
- **Accessibilité** : contrastes lisibles, grandes polices, lecteur d'écran, information jamais donnée par la couleur seule.
- **Rapidité** : une prise s'affiche sans attendre le réseau.
- **Fiabilité** : fermer l'application ou la mettre à jour ne perd pas de données.

### Tests

- Automatiques : totaux, objectifs historiques, semaine, changement d'heure, rappels, file de synchronisation.
- Base : un utilisateur ne peut pas lire les données d'un autre, un non-admin n'accède pas à l'admin.
- Sur téléphone réel : mode avion, notifications, redémarrage, autorisations refusées, Bluetooth.

Vérification du code, des types et des tests à chaque pull request. Environnements Supabase séparés pour le développement et la production.

## 12. Étapes

| Étape | Résultat vérifiable |
|---|---|
| 0. Cadrage | Ce document est relu, les maquettes sont accessibles |
| 1. Base | L'application démarre sur Android, avec navigation et thème |
| 2. Hydratation | Prises, objectif et historique fonctionnent en mode avion |
| 3. Semaine et rappels | Graphique juste, rappels reçus sur téléphone réel |
| 4. Gourde simulée | Une prise simulée met à jour l'accueil. **Fin de V1, démo possible** |
| 5. Comptes et synchro | Les données sont retrouvées sur un autre téléphone |
| 6. Admin | Un admin voit les statistiques, les autres sont bloqués. **Fin de V2** |
| 7. Vraie gourde | Une vraie prise arrive dans l'application |

L'analyse du prototype peut avancer en parallèle dès l'étape 1. Les dates seront fixées quand l'échéance et l'équipe disponible seront connues.

## 13. Risques

| Risque | Réponse |
|---|---|
| Gourde sans Bluetooth ou protocole illisible | Gourde simulée, puis modèle documenté ou ESP32 |
| Mesures de la gourde peu précises | Correction manuelle, tests avec un verre doseur |
| Rappels retardés par le téléphone | Tests sur plusieurs marques, aide dans l'application |
| Synchro plus longue que prévu | V1 complète sans Supabase |
| Projet trop large | Aucun ajout avant la fin de la V1 |
| Fuite de données | RLS testée, collecte minimale |

## 14. Questions à confirmer

**Bloquantes pour certaines étapes**

1. Où sont les maquettes Figma et la charte graphique ? (étape 1, pour le design final)
2. Quelle est la date de rendu ou de démo, et qui développe ? (planning)
3. Les comptes ou l'admin sont-ils exigés pour la démo ? Si oui, les étapes 5 et 6 remontent. (priorités)
4. Le prototype a-t-il du Bluetooth ? (étape 7)

**À régler avant la V2**

5. Où est stockée la liste d'attente, et doit-elle apparaître dans l'admin ?
6. Qui sont les administrateurs et de quoi ont-ils réellement besoin ?
7. Faut-il une connexion avec Google ou Apple ?
8. Qui est responsable des données, et l'application vise-t-elle aussi des mineurs ?
9. Publication sur les stores, ou simple démonstration ?
10. Quel budget pour Supabase, les stores et le matériel ?
