<p align="center">
  <a href="https://mfi.corsica/"><img src="docs/bandeau.png" alt="MFI Remote Control : contrôlez un téléphone Android depuis un PC Windows, sur le même réseau local" width="900"></a>
</p>
<p align="center">
  <a href="https://jb-mfi.github.io/mfi-remote-control-android-pub/"><img src="docs/bouton-installer.svg" alt="Installer sur un téléphone" width="420"></a>
</p>
<p align="center">
  <a href="https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/MFI-Remote-Control.exe"><b>Télécharger la console PC</b></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/Guide-MFI-Remote-Control.pdf">Guide d'utilisation</a>
</p>

## Installer sur un téléphone

**Branchez le téléphone au PC, cliquez sur le bouton, c'est installé.** La page règle aussi les autorisations. Il faut **Chrome ou Edge** sur le PC (Firefox ne permet pas la liaison USB), et Android 10 ou plus récent sur le téléphone.

Le câble est nécessaire : Android (Google Play Protect) bloque les applications de contrôle à distance téléchargées directement sur le téléphone.

## Installer sur le PC

1. Téléchargez [**MFI-Remote-Control.exe**](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/MFI-Remote-Control.exe) (Windows 10 ou 11, 64 bits).
2. Si Edge affiche « Vérifiez que vous faites confiance à MFI-Remote-Control.exe », cliquez sur la flèche à côté de « Supprimer », puis sur « Conserver quand même ».
3. Ouvrez le fichier. Si Windows affiche « Windows a protégé votre ordinateur », cliquez sur « Informations complémentaires », puis « Exécuter quand même ».
4. Répondez **Oui** pour l'installer. Il s'ajoute au menu Démarrer. Aucun droit d'administrateur n'est nécessaire.

Ces deux messages sont normaux : le programme n'a pas de certificat éditeur et il est encore peu téléchargé. Ne continuez que si le fichier vient de cette page.

## Mises à jour

Les deux applications cherchent une nouvelle version une fois par jour et proposent de l'installer. Le carnet de téléphones, le mot de passe et les réglages sont conservés. Chaque version est signée par MFI et vérifiée avant l'installation.

Le contrôle à distance reste limité au réseau local. Internet ne sert qu'à l'installation et aux mises à jour.

<details>
<summary>Préparer un téléphone sans navigateur, avec adb</summary>

Placez [MFI-Remote-Control.apk](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/MFI-Remote-Control.apk) et [preparer-telephone.ps1](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/preparer-telephone.ps1) dans le même dossier, puis suivez le guide.
</details>
