<p align="center">
  <a href="https://jb-mfi.github.io/mfi-remote-control-android-pub/"><img src="docs/bandeau.svg" alt="MFI ARC : contrôle à distance pour Android, depuis un PC Windows du même réseau local" width="100%"></a>
</p>
<p align="center">
  <a href="https://jb-mfi.github.io/mfi-remote-control-android-pub/"><img src="docs/bouton-installer.svg" alt="Installer sur un téléphone" width="270"></a>
  <a href="https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/MFI-ARC.exe"><img src="docs/bouton-console.svg" alt="Télécharger la console PC" width="270"></a>
  <a href="https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/Guide-MFI-ARC.pdf"><img src="docs/bouton-guide.svg" alt="Guide d'utilisation" width="270"></a>
</p>
<p align="center">
  <img src="docs/apercu.png" alt="La console MFI ARC : le carnet de téléphones et deux téléphones ouverts en onglets" width="100%">
</p>

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="docs/picto-controle.svg" alt="" width="56"><br><b>Contrôle complet</b><br>Souris, clavier, copier-coller et envoi de fichiers.</td>
    <td align="center" valign="top" width="33%"><img src="docs/picto-onglets.svg" alt="" width="56"><br><b>Plusieurs téléphones</b><br>En onglets ou en fenêtres, avec le nombre de notifications.</td>
    <td align="center" valign="top" width="33%"><img src="docs/picto-local.svg" alt="" width="56"><br><b>Réseau local uniquement</b><br>Connexion chiffrée et mot de passe, jamais par Internet.</td>
  </tr>
</table>

## Installer sur un téléphone

1. Branchez le téléphone au PC avec un câble USB.
2. Cliquez sur [**Installer sur un téléphone**](https://jb-mfi.github.io/mfi-remote-control-android-pub/) et suivez la page. Elle règle aussi les autorisations.
3. Sur le téléphone, choisissez le mot de passe, autorisez le contrôle à distance, puis activez l'accès.

Il faut **Chrome ou Edge** sur le PC (Firefox ne permet pas la liaison USB), et Android 10 ou plus récent sur le téléphone.

Le câble est nécessaire : Android (Google Play Protect) bloque les applications de contrôle à distance téléchargées directement sur le téléphone.

## Installer sur le PC

1. Téléchargez [**la console PC**](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/MFI-ARC.exe) (Windows 10 ou 11, 64 bits).
2. Ouvrez le fichier et cliquez sur **Installer**. La console s'ajoute au menu Démarrer, sans droits d'administrateur.

<details>
<summary><b>Edge ou Windows affiche un avertissement ?</b></summary>
<br>

- **Edge**, « Vérifiez que vous faites confiance à MFI-ARC.exe » : cliquez sur la flèche à côté de « Supprimer », puis sur « Conserver quand même ».
- **Windows**, « Windows a protégé votre ordinateur » : cliquez sur « Informations complémentaires », puis « Exécuter quand même ».

Ces deux messages sont normaux : le programme n'a pas de certificat éditeur et il est encore peu téléchargé. Ne continuez que si le fichier vient de cette page.
</details>

## Mises à jour

Les deux applications cherchent une nouvelle version une fois par jour et proposent de l'installer. Le carnet de téléphones, le mot de passe et les réglages sont conservés. Chaque version est signée par MFI et vérifiée avant l'installation. Internet ne sert qu'à l'installation et aux mises à jour.

<details>
<summary><b>Préparer un téléphone sans navigateur, avec adb</b></summary>
<br>

Placez [MFI-ARC.apk](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/MFI-ARC.apk) et [preparer-telephone.ps1](https://github.com/JB-MFI/mfi-remote-control-android-pub/releases/latest/download/preparer-telephone.ps1) dans le même dossier, puis suivez le guide.
</details>
