# MFI Remote Control

Contrôlez un téléphone Android depuis un PC Windows, sur le même réseau local.

## Télécharger la dernière version

| Appareil | Fichier |
|---|---|
| **PC** (Windows 10 ou 11, 64 bits) | [**MFI-Remote-Control.exe**](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/MFI-Remote-Control.exe) |
| **Téléphone** (Android 10 ou plus récent) | [**MFI-Remote-Control.apk**](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/MFI-Remote-Control.apk) |
| Guide d'utilisation | [Guide PDF](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/Guide-MFI-Remote-Control.pdf) |
| Préparation du téléphone par USB | [preparer-telephone.ps1](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/preparer-telephone.ps1) |

## Installer sur le PC

1. Téléchargez **MFI-Remote-Control.exe** et ouvrez-le.
2. Si Windows affiche « Windows a protégé votre ordinateur », cliquez sur « Informations complémentaires », puis « Exécuter quand même ». Le programme n'a pas de certificat éditeur.
3. Répondez **Oui** pour l'installer. Il s'ajoute au menu Démarrer. Aucun droit d'administrateur n'est nécessaire.

## Installer sur le téléphone

**Méthode conseillée, par USB.** Elle évite de valider le partage d'écran à chaque connexion. Placez `MFI-Remote-Control.apk` et `preparer-telephone.ps1` dans le même dossier, puis suivez le guide.

**Sans câble :**

1. Ouvrez cette page sur le téléphone et téléchargez **MFI-Remote-Control.apk**.
2. Ouvrez le fichier et autorisez le navigateur à installer des applications si Android le demande.
3. Dans l'application, choisissez le mot de passe, autorisez le contrôle à distance, puis activez l'accès.
4. Si Android refuse l'accessibilité (« paramètre restreint »), ouvrez la fiche de l'application dans les paramètres, puis le menu ⋮ et « Autoriser les paramètres restreints ».

Sans la préparation USB, le partage d'écran doit être accepté sur le téléphone à chaque connexion.

## Mises à jour

Les deux applications cherchent une nouvelle version une fois par jour et proposent de l'installer. Le carnet de téléphones, le mot de passe et les réglages sont conservés. Chaque version est signée par MFI et vérifiée avant l'installation.

Le contrôle à distance reste limité au réseau local. Internet ne sert qu'aux mises à jour.
