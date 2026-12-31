import { env, json } from './_shared';

export default function handler(req: any, res: any) {
  if (req.method !== 'GET') return json(res, 405, { ok: false });
  const publicKey = env('VAPID_PUBLIC_KEY');
  const privateKey = env('VAPID_PRIVATE_KEY');
  const recoveryAvailable = Boolean(
    env('UPSTASH_REDIS_REST_URL') &&
    env('UPSTASH_REDIS_REST_TOKEN') &&
    env('QSTASH_TOKEN') &&
    env('RECOVERY_WEBHOOK_SECRET') &&
    env('RESEND_API_KEY') &&
    env('RECOVERY_FROM_EMAIL')
  );
  const pushAvailable = Boolean(publicKey && privateKey);
  return json(res, 200, {
    recoveryAvailable,
    pushAvailable,
    publicKey: pushAvailable ? publicKey : null
  });
}
