import { env, json } from './_shared';

export default function handler(req: any, res: any) {
  if (req.method !== 'GET') return json(res, 405, { ok: false });
  const publicKey = env('VAPID_PUBLIC_KEY');
  return json(res, 200, { pushAvailable: Boolean(publicKey), publicKey: publicKey || null });
}
