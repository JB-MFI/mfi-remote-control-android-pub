// Protocole « adb » d'Android par USB, réduit à ce qu'il faut pour installer une application depuis le navigateur.
// Chaque échange est un en-tête de 24 octets (commande, deux arguments, taille, somme, contrôle) suivi des données.

export const FILTER = { classCode: 0xff, subclassCode: 0x42, protocolCode: 1 };

const code = text => new DataView(new TextEncoder().encode(text).buffer).getUint32(0, true);
const CNXN = code('CNXN'), AUTH = code('AUTH'), OPEN = code('OPEN'), OKAY = code('OKAY'), WRTE = code('WRTE'), CLSE = code('CLSE');
const VERSION = 0x01000001;
const LARGEST = 256 * 1024;

export class AdbError extends Error {
  constructor(reason, message) { super(message); this.reason = reason; }
}

/** Clé publique au format d'Android. Elle ne sert qu'à cette page ouverte : rien n'est enregistré dans le navigateur. */
export async function publicKey(jwk) {
  if (!jwk) {
    const pair = await crypto.subtle.generateKey(
      { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-1' }, true, ['sign', 'verify']);
    jwk = await crypto.subtle.exportKey('jwk', pair.publicKey);
  }
  const modulus = Uint8Array.from(atob(jwk.n.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const n = modulus.reduce((sum, byte) => (sum << 8n) | BigInt(byte), 0n);
  const word = 1n << 32n;
  let inverse = 1n; // Inverse de n modulo 2^32, par la méthode de Newton.
  for (let i = 0; i < 5; i++) inverse = (inverse * (2n - n * inverse)) & (word - 1n);
  const bytes = new Uint8Array(524), view = new DataView(bytes.buffer);
  view.setUint32(0, 64, true);
  view.setUint32(4, Number((word - inverse) & (word - 1n)), true);
  const write = (value, offset) => { for (let i = 0; i < 256; i++, value >>= 8n) bytes[offset + i] = Number(value & 255n); };
  write(n, 8);
  write((1n << 4096n) % n, 264);
  view.setUint32(520, 65537, true);
  return btoa(String.fromCharCode(...bytes)) + ' MFI-Remote-Control@navigateur';
}

export class Adb {
  #device; #interface; #in; #out; #packet; #limit = 4096; #next = 1;

  constructor(device) { this.#device = device; }

  /** Ouvre la liaison. `onConfirm` est appelé quand le téléphone demande d'autoriser le débogage. */
  async connect(onConfirm) {
    const device = this.#device;
    await device.open();
    if (!device.configuration) await device.selectConfiguration(1);
    for (const candidate of device.configuration.interfaces) {
      const alternate = candidate.alternates.find(a =>
        a.interfaceClass === FILTER.classCode && a.interfaceSubclass === FILTER.subclassCode && a.interfaceProtocol === FILTER.protocolCode);
      if (!alternate) continue;
      this.#interface = candidate.interfaceNumber;
      this.#in = alternate.endpoints.find(e => e.direction === 'in' && e.type === 'bulk');
      this.#out = alternate.endpoints.find(e => e.direction === 'out' && e.type === 'bulk');
      this.#packet = this.#in.packetSize;
    }
    if (this.#interface === undefined) throw new AdbError('debug', 'Le débogage USB est désactivé.');
    try { await device.claimInterface(this.#interface); }
    catch { throw new AdbError('busy', 'Un autre programme utilise la liaison USB.'); }

    await this.#send(CNXN, VERSION, LARGEST, new TextEncoder().encode('host::\0'));
    let asked = false;
    for (;;) {
      const message = await this.#receive();
      if (message.command === CNXN) { this.#limit = Math.min(message.arg1, LARGEST); return; }
      if (message.command !== AUTH || message.arg0 !== 1 || asked) continue;
      // La clé est nouvelle : le téléphone demande toujours l'accord de l'utilisateur.
      asked = true;
      onConfirm?.();
      await this.#send(AUTH, 3, 0, new TextEncoder().encode(await publicKey() + '\0'));
    }
  }

  /** Exécute une commande, lui envoie éventuellement des données, et rend tout ce qu'elle a écrit. */
  async run(command, body = new Uint8Array(0), onProgress) {
    const local = this.#next++, output = [];
    let remote = 0, sent = 0;
    await this.#send(OPEN, local, 0, new TextEncoder().encode(`exec:${command}\0`));
    for (;;) {
      const message = await this.#receive();
      if (message.arg1 !== local) continue;
      if (message.command === OKAY) {
        remote = message.arg0;
        if (sent < body.length) {
          const part = body.subarray(sent, sent + this.#limit);
          await this.#send(WRTE, local, remote, part);
          sent += part.length;
          onProgress?.(sent / body.length);
        }
      } else if (message.command === WRTE) {
        output.push(message.data);
        await this.#send(OKAY, local, message.arg0);
      } else if (message.command === CLSE) {
        if (!remote) throw new AdbError('refused', 'Le téléphone a refusé la commande.');
        await this.#send(CLSE, local, remote);
        return (await new Blob(output).text()).trim();
      }
    }
  }

  async close() {
    try { await this.#device.close(); } catch { /* Téléphone déjà débranché. */ }
  }

  async #send(command, arg0, arg1, data = new Uint8Array(0)) {
    const header = new DataView(new ArrayBuffer(24));
    [command, arg0, arg1, data.length, data.reduce((sum, byte) => (sum + byte) >>> 0, 0), ~command >>> 0]
      .forEach((value, index) => header.setUint32(index * 4, value, true));
    await this.#write(header.buffer);
    if (!data.length) return;
    await this.#write(data);
    // Un envoi qui remplit exactement ses paquets USB se termine par un paquet vide.
    if (data.length % this.#out.packetSize === 0) await this.#write(new Uint8Array(0));
  }

  async #write(data) {
    const result = await this.#device.transferOut(this.#out.endpointNumber, data);
    if (result.status !== 'ok') throw new AdbError('usb', 'La liaison USB a été interrompue.');
  }

  async #read(length) {
    // La demande est arrondie au paquet supérieur : USB refuse de recevoir plus que demandé.
    const result = await this.#device.transferIn(this.#in.endpointNumber, Math.ceil(length / this.#packet) * this.#packet);
    if (result.status !== 'ok') throw new AdbError('usb', 'La liaison USB a été interrompue.');
    return result.data;
  }

  async #receive() {
    for (;;) {
      const header = await this.#read(24);
      if (header.byteLength !== 24) continue; // Reste d'un échange précédent.
      const [command, arg0, arg1, length, , magic] = [0, 4, 8, 12, 16, 20].map(offset => header.getUint32(offset, true));
      if ((~command >>> 0) !== magic || length > 1024 * 1024) continue;
      const data = new Uint8Array(length);
      for (let done = 0; done < length;) {
        const part = await this.#read(length - done);
        data.set(new Uint8Array(part.buffer, part.byteOffset, part.byteLength), done);
        done += part.byteLength;
      }
      return { command, arg0, arg1, data };
    }
  }
}
