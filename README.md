# MFI Remote Control

Contrôlez un téléphone Android depuis un PC Windows, sur le même réseau local.

<p align="center">
  <a href="https://jb-mfi.github.io/mfi-remote-control-android-pub/"><img src="docs/bouton-installer.svg" alt="Installer sur un téléphone" width="420"></a>
</p>
<p align="center">
  <a href="https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/MFI-Remote-Control.exe"><b>Télécharger la console PC</b></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/Guide-MFI-Remote-Control.pdf">Guide d'utilisation</a>
</p>

## Installer sur un téléphone

**Branchez le téléphone au PC, cliquez sur le bouton, c'est installé.** La page règle aussi les autorisations. Il faut Chrome ou Edge sur le PC, et Android 10 ou plus récent sur le téléphone.

Sans câble, ouvrez [la même page](https://jb-mfi.github.io/mfi-remote-control-android-pub/) sur le téléphone pour télécharger l'application. Le partage d'écran devra alors être accepté à chaque connexion.

## Installer sur le PC

1. Téléchargez [**MFI-Remote-Control.exe**](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/MFI-Remote-Control.exe) et ouvrez-le (Windows 10 ou 11, 64 bits).
2. Si Windows affiche « Windows a protégé votre ordinateur », cliquez sur « Informations complémentaires », puis « Exécuter quand même ». Le programme n'a pas de certificat éditeur.
3. Répondez **Oui** pour l'installer. Il s'ajoute au menu Démarrer. Aucun droit d'administrateur n'est nécessaire.

## Mises à jour

Les deux applications cherchent une nouvelle version une fois par jour et proposent de l'installer. Le carnet de téléphones, le mot de passe et les réglages sont conservés. Chaque version est signée par MFI et vérifiée avant l'installation.

Le contrôle à distance reste limité au réseau local. Internet ne sert qu'à l'installation et aux mises à jour.

<details>
<summary>Préparer un téléphone sans navigateur, avec adb</summary>

Placez [MFI-Remote-Control.apk](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/MFI-Remote-Control.apk) et [preparer-telephone.ps1](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/preparer-telephone.ps1) dans le même dossier, puis suivez le guide.
</details>
