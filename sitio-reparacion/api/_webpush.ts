import {
  createCipheriv,
  createECDH,
  createHmac,
  createPrivateKey,
  randomBytes,
  sign
} from 'node:crypto';

type Subscription = {
  endpoint: string;
  keys: { p256dh: string; auth: string };
};

function decodeBase64Url(value: string): Buffer {
  return Buffer.from(value.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
}

function encodeBase64Url(value: Buffer): string {
  return value.toString('base64url');
}

function hkdfExtract(salt: Buffer, input: Buffer): Buffer {
  return createHmac('sha256', salt).update(input).digest();
}

function hkdfExpand(prk: Buffer, info: Buffer, length: number): Buffer {
  let previous = Buffer.alloc(0);
  let output = Buffer.alloc(0);
  for (let counter = 1; output.length < length; counter += 1) {
    previous = createHmac('sha256', prk)
      .update(Buffer.concat([previous, info, Buffer.from([counter])]))
      .digest();
    output = Buffer.concat([output, previous]);
  }
  return output.subarray(0, length);
}

function vapidToken(endpoint: URL, publicKey: string, privateKey: string, subject: string): string {
  const raw = decodeBase64Url(publicKey);
  if (raw.length !== 65 || raw[0] !== 4) throw new Error('INVALID_VAPID_PUBLIC_KEY');
  const jwk = createPrivateKey({
    key: {
      kty: 'EC', crv: 'P-256',
      x: encodeBase64Url(raw.subarray(1, 33)),
      y: encodeBase64Url(raw.subarray(33, 65)),
      d: privateKey
    },
    format: 'jwk'
  });
  const header = encodeBase64Url(Buffer.from(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const claims = encodeBase64Url(Buffer.from(JSON.stringify({
    aud: endpoint.origin,
    exp: Math.floor(Date.now() / 1000) + 12 * 60 * 60,
    sub: subject
  })));
  const input = header + '.' + claims;
  const signature = sign('sha256', Buffer.from(input), { key: jwk, dsaEncoding: 'ieee-p1363' });
  return input + '.' + encodeBase64Url(signature);
}

function encryptedBody(subscription: Subscription, message: string): Buffer {
  const clientPublic = decodeBase64Url(subscription.keys.p256dh);
  const authSecret = decodeBase64Url(subscription.keys.auth);
  if (clientPublic.length !== 65 || authSecret.length < 16) throw new Error('INVALID_PUSH_SUBSCRIPTION');

  const ecdh = createECDH('prime256v1');
  ecdh.generateKeys();
  const serverPublic = ecdh.getPublicKey();
  const shared = ecdh.computeSecret(clientPublic);

  const authPrk = hkdfExtract(authSecret, shared);
  const keyInfo = Buffer.concat([
    Buffer.from('WebPush: info\0', 'utf8'),
    clientPublic,
    serverPublic
  ]);
  const ikm = hkdfExpand(authPrk, keyInfo, 32);
  const salt = randomBytes(16);
  const contentPrk = hkdfExtract(salt, ikm);
  const cek = hkdfExpand(contentPrk, Buffer.from('Content-Encoding: aes128gcm\0', 'utf8'), 16);
  const nonce = hkdfExpand(contentPrk, Buffer.from('Content-Encoding: nonce\0', 'utf8'), 12);
  const plaintext = Buffer.concat([Buffer.from(message, 'utf8'), Buffer.from([2])]);

  const cipher = createCipheriv('aes-128-gcm', cek, nonce);
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final(), cipher.getAuthTag()]);
  const header = Buffer.alloc(21 + serverPublic.length);
  salt.copy(header, 0);
  header.writeUInt32BE(4096, 16);
  header[20] = serverPublic.length;
  serverPublic.copy(header, 21);
  return Buffer.concat([header, ciphertext]);
}

export async function sendWebPush(subscription: Subscription, payload: Record<string, unknown>): Promise<void> {
  const publicKey = (process.env.VAPID_PUBLIC_KEY || '').trim();
  const privateKey = (process.env.VAPID_PRIVATE_KEY || '').trim();
  const subject = (process.env.VAPID_SUBJECT || 'mailto:soporte@reparaciondecelulares.vercel.app').trim();
  if (!publicKey || !privateKey) throw new Error('VAPID_NOT_CONFIGURED');

  const endpoint = new URL(subscription.endpoint);
  const token = vapidToken(endpoint, publicKey, privateKey, subject);
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: 'vapid t=' + token + ', k=' + publicKey,
      TTL: '86400',
      Urgency: 'normal',
      'Content-Type': 'application/octet-stream',
      'Content-Encoding': 'aes128gcm'
    },
    body: encryptedBody(subscription, JSON.stringify(payload))
  });
  if (response.status === 404 || response.status === 410) throw new Error('PUSH_SUBSCRIPTION_GONE');
  if (!response.ok) throw new Error('PUSH_DELIVERY_FAILED_' + response.status);
}
