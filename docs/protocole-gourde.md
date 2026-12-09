# Protocole Bluetooth de la gourde ENCOOL

Déduit le 2026-12-09 en enregistrant les échanges entre l'appli du fournisseur (Encool) et la gourde, via le journal HCI Bluetooth d'Android. Rien ici ne vient d'une documentation officielle : ce qui est **confirmé** a été vérifié dans l'enregistrement, ce qui est **supposé** reste à vérifier.

## Identification

- Nom Bluetooth annoncé : `ENCOOL-<adresse sans les deux-points>`, par exemple `ENCOOL-63a12001df91`.
- Bluetooth Low Energy, connexion **sans appairage ni code**.
- Contenances proposées par l'appli Encool : 720 ml ou 960 ml.

## Service et caractéristiques

| Rôle | UUID | Propriétés |
|---|---|---|
| Service principal | `11110001-1111-1111-1111-111111111111` | |
| Téléphone → gourde (commandes) | `11110002-1111-1111-1111-111111111111` | Write without response |
| Gourde → téléphone (réponses) | `11110003-1111-1111-1111-111111111111` | Notify, Write |

Autres services présents, non utilisés par Encool pendant l'enregistrement : `0xFFC0` (probablement la mise à jour du firmware : **ne rien y écrire**), `0xFF90`, `0xFFE0`, plus les services standard `0x1800`, `0x1801` et `0x180A`.

## Format d'une trame (confirmé)

```
FA FA 5A 5A | type | checksum | commande (2 octets) | longueur (2 octets, big-endian) | données ...
```

- **En-tête** : toujours `FA FA 5A 5A`.
- **type** : `03` ou `04` pour une trame envoyée par l'appli, `04` ou `05` pour une trame envoyée par la gourde (voir les exemples).
- **checksum** : somme de **tous les octets de la trame sauf `type` et `checksum`**, modulo 256. Vérifié sur les 50 trames de l'enregistrement, sans aucune erreur.
- Les nombres sont en big-endian, sur 2 octets.
- Les données ont toujours 2 octets de plus que la longueur annoncée. Leur rôle n'est pas compris, mais il suffit de recopier les trames telles quelles.
- Une même notification peut contenir **plusieurs trames à la suite** : il faut la découper sur l'en-tête `FA FA 5A 5A`.

## Séquence de connexion utilisée par Encool (confirmé)

1. Se connecter et activer les notifications sur `11110003`.
2. Écrire **« demander l'état »** sur `11110002` :
   `FA FA 5A 5A 04 A2 FF FB 00 00 00 00`
3. La gourde répond avec une trame d'**état** (voir plus bas).
4. Écrire `FA FA 5A 5A 03 B0 FF 03 00 06 00 00 00 00 00 00 00 00`. La gourde répond `FA FA 5A 5A 04 D8 FF FF 00 00 00 32`, probablement un accusé de réception. Encool renvoie aussi cette commande quand on revient sur l'écran d'accueil. Son rôle exact reste **supposé**.

Ensuite, **la gourde envoie d'elle-même une trame d'état à chaque changement**, sans qu'on la redemande : niveau d'eau, température…

Commande vue une seule fois, juste après l'ajout de la gourde dans Encool, peut-être l'envoi de la contenance ou d'un réglage (**supposé**) :
`FA FA 5A 5A 03 BD FF 13 00 02 00 00 00 01`

## Trame d'état (commande `FF FB`, envoyée par la gourde)

Exemple : `FA FA 5A 5A 05 2D FF FB 00 0C 00 32 00 07 00 2C 00 19 00 01 00 00 00 00`

Les données sont lues par blocs de 2 octets :

| Position | Exemple | Signification | Statut |
|---|---|---|---|
| 1 | `00 32` = 50 | toujours 50 dans l'enregistrement, signification inconnue | inconnu |
| 2 | `00 07` = 7 | 8 au début, gourde en charge, puis 7 : peut-être le niveau de batterie | supposé |
| 3 | `00 2C` = 44 | **eau restante en %** | **confirmé** : 33 %, 61 % et 44 % correspondent exactement à ce qu'affichait Encool |
| 4 | `00 19` = 25 | varie entre 23 et 28 : probablement la **température de l'eau en °C** | supposé |
| 5 | `00 01` = 1 | toujours 1 | inconnu |

## Calcul des gorgées

L'enregistrement ne contient **aucune trame « gorgée »**. Encool déduit les gorgées de la **baisse du niveau d'eau** :
`ml bus = (ancien % − nouveau %) × contenance / 100`.
Exemple de 12:23 : 61 % → 44 %, soit 17 % de 720 ml ≈ 122 ml.

La gourde ne met à jour son niveau qu'une fois **reposée droite et immobile**, avec un délai d'environ une minute. Une hausse du niveau correspond à un remplissage et ne doit pas compter comme une gorgée.

## Points à vérifier

- Le rôle des positions 1, 2 et 5 de la trame d'état, et de la commande `FF 03`.
- Si la commande `FF 13` règle la contenance (720 ou 960 ml).
- Si la gourde coupe la connexion quand on ne lui envoie pas « demander l'état » au début (observé avec nRF Connect).
