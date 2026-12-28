import { Adb, AdbError, FILTER } from './adb.js';

const APP = 'corsica.mfi.remotecontrol';
const FILE = 'MFI-ARC.apk';
const $ = id => document.getElementById(id);

/** Commande dont l'échec interrompt l'installation. */
async function must(adb, command) {
  const output = await adb.run(`${command}; echo "::$?"`);
  const [, text, status] = output.match(/^([\s\S]*?)::(\d+)$/) ?? [];
  if (status !== '0') throw new AdbError('command', `Le téléphone a refusé une autorisation : ${text ?? output}`);
  return text.trim();
}

/** Fichier de cette page, comparé à la fiche de version avant d'être envoyé au téléphone. */
export async function download() {
  const get = async name => {
    const answer = await fetch(name, { cache: 'no-cache' });
    if (!answer.ok) throw new AdbError('download', 'Le téléchargement a échoué. Vérifiez la connexion à Internet.');
    return answer;
  };
  const sheet = Object.fromEntries((await (await get('version.txt')).text()).trim().split('\n').map(line => line.trim().split('=')));
  const apk = new Uint8Array(await (await get(FILE)).arrayBuffer());
  const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', apk))].map(b => b.toString(16).padStart(2, '0')).join('');
  if (hash !== sheet['android.sha256']) throw new AdbError('download', 'Le fichier téléchargé est incomplet. Rechargez la page et recommencez.');
  return { version: sheet.version, apk };
}

/** Même travail que preparer-telephone.ps1 : installe par-dessus, sans rien effacer, puis accorde les autorisations. */
export async function prepare(adb, apk, say) {
  const sdk = Number(await must(adb, 'getprop ro.build.version.sdk'));
  if (sdk < 29) throw new AdbError('old', 'Ce téléphone est trop ancien : il faut Android 10 ou plus récent.');
  say('Installation : 0 %', 0);
  // --user 0 : profil principal seulement. Le Dossier sécurisé et le profil professionnel ne sont pas touchés.
  const result = await adb.run(`cmd package install -r --user 0 -S ${apk.length}`, apk,
    part => say(part < 1 ? `Installation : ${Math.floor(part * 100)} %` : 'Android termine l\'installation...', part));
  if (!result.includes('Success')) {
    if (result.includes('VERSION_DOWNGRADE')) throw new AdbError('newer', 'Une version plus récente est déjà installée sur ce téléphone.');
    if (result.includes('UPDATE_INCOMPATIBLE')) throw new AdbError('signature', 'Une autre édition de l\'application est déjà installée. Rien n\'a été modifié ; contactez MFI.');
    throw new AdbError('install', `Android a refusé l'installation : ${result || 'aucune réponse'}`);
  }
  say('Réglage des autorisations...', 1);
  for (const permission of ['PROJECT_MEDIA', 'SYSTEM_ALERT_WINDOW', 'REQUEST_INSTALL_PACKAGES'])
    await must(adb, `appops set --user 0 ${APP} ${permission} allow`);
  if (sdk >= 33) await must(adb, `pm grant --user 0 ${APP} android.permission.POST_NOTIFICATIONS`);
  await must(adb, `dumpsys deviceidle whitelist +${APP}`);
  if (!(await must(adb, `appops get --user 0 ${APP} PROJECT_MEDIA`)).includes('allow'))
    throw new AdbError('command', 'L\'autorisation de partage d\'écran n\'a pas été enregistrée.');
  // Nombre de notifications sur l'onglet du PC : facultatif, un refus ne bloque pas l'installation.
  await adb.run(`cmd notification allow_listener ${APP}/${APP}.NotificationCounter 0`);
  await must(adb, `am start --user 0 -n ${APP}/.MainActivity`);
}

const HELP = {
  none: 'Aucun téléphone choisi. S\'il n\'est pas dans la liste, vérifiez le débogage USB et essayez un autre câble : certains ne font que charger.',
  busy: 'Un autre programme utilise déjà la liaison USB. Fermez Android Studio, adb ou tout autre outil Android, débranchez puis rebranchez le téléphone, et recommencez.',
  open: 'Windows n\'a pas pu ouvrir la liaison USB. Fermez les autres outils Android, puis rebranchez le téléphone. Si cela continue, installez le pilote USB de la marque du téléphone.',
  usb: 'La liaison USB a été coupée. Rebranchez le téléphone et recommencez : rien n\'a été effacé.',
};

function explain(error) {
  if (error instanceof AdbError) return HELP[error.reason] ?? error.message;
  if (error.name === 'NotFoundError') return /select/i.test(error.message) ? HELP.none : HELP.usb;
  if (error.name === 'SecurityError') return HELP.open;
  if (error.name === 'NetworkError' || error.name === 'InvalidStateError') return HELP.usb;
  return `Erreur inattendue : ${error.message}`;
}

function say(text, part) {
  $('etat').hidden = false;
  $('etat').className = 'etat';
  $('etat-texte').textContent = text;
  $('barre').hidden = part === undefined;
  $('barre').value = part ?? 0;
}

async function install() {
  $('installer').disabled = true;
  $('suite').hidden = true;
  let adb;
  try {
    const device = await navigator.usb.requestDevice({ filters: [FILTER] });
    say('Téléchargement de l\'application...');
    const { version, apk } = await download();
    say('Connexion au téléphone...');
    adb = new Adb(device);
    try { await adb.connect(() => say('Déverrouillez le téléphone et touchez « Autoriser » dans le message « Autoriser le débogage USB ».')); }
    catch (error) { throw error.name === 'SecurityError' || error.name === 'NetworkError' ? new AdbError('open') : error; }
    await prepare(adb, apk, say);
    say(`La version ${version} est installée.`);
    $('etat').className = 'etat reussi';
    $('suite').hidden = false;
    $('suite').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (error) {
    say(explain(error));
    $('etat').className = 'etat erreur';
  } finally {
    await adb?.close();
    $('installer').disabled = false;
  }
}

if ($('installer')) {
  const phone = /Android/i.test(navigator.userAgent);
  document.body.classList.toggle('sur-telephone', phone);
  if (navigator.usb) $('installer').addEventListener('click', install);
  else if (!phone) {
    $('installer').disabled = true;
    say('Ce navigateur ne permet pas la liaison USB. Ouvrez cette page avec Google Chrome ou Microsoft Edge, sur un PC.');
    $('etat').className = 'etat erreur';
  }
}
