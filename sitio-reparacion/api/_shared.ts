import { createHmac, timingSafeEqual } from 'node:crypto';

export type RecoveryLead = {
  id: string;
  email: string;
  model: string;
  service: string;
  option: string;
  pagePath: string;
  createdAt: number;
  dueAt: number;
  status: 'scheduled' | 'contact_opened' | 'unsubscribed' | 'sent';
  emailSent: boolean;
  pushSent: boolean;
  qstashMessageId?: string;
  pushSubscription?: {
    endpoint: string;
    expirationTime?: number | null;
    keys: { p256dh: string; auth: string };
  } | null;
};

export function env(name: string): string {
  return (process.env[name] || '').trim();
}

export function json(res: any, status: number, value: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(value));
}

export function bodyOf(req: any): Record<string, any> {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  const raw = Buffer.isBuffer(req.body) ? req.body.toString('utf8') : String(req.body || '');
  if (!raw) return {};
  try { return JSON.parse(raw); } catch { return {}; }
}

export async function redisCommand(...args: Array<string | number>): Promise<any> {
  const url = env('UPSTASH_REDIS_REST_URL').replace(/\/$/, '');
  const token = env('UPSTASH_REDIS_REST_TOKEN');
  if (!url || !token) throw new Error('REDIS_NOT_CONFIGURED');
  const response = await fetch(url, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify(args)
  });
  if (!response.ok) throw new Error('REDIS_HTTP_' + response.status);
  const data = await response.json() as { result?: unknown; error?: string };
  if (data.error) throw new Error('REDIS_COMMAND_FAILED');
  return data.result;
}

export async function loadLead(id: string): Promise<RecoveryLead | null> {
  const value = await redisCommand('GET', 'reparacel:recovery:' + id);
  if (typeof value !== 'string') return null;
  try { return JSON.parse(value) as RecoveryLead; } catch { return null; }
}

export async function saveLead(lead: RecoveryLead): Promise<void> {
  await redisCommand('SET', 'reparacel:recovery:' + lead.id, JSON.stringify(lead), 'EX', 60 * 60 * 24 * 90);
}

export function hmac(value: string): string {
  const secret = env('RECOVERY_WEBHOOK_SECRET');
  if (!secret || secret.length < 32) throw new Error('RECOVERY_SECRET_NOT_CONFIGURED');
  return createHmac('sha256', secret).update(value).digest('hex');
}

export function signatureMatches(expected: string, received: string): boolean {
  if (!expected || !received || expected.length !== received.length) return false;
  try { return timingSafeEqual(Buffer.from(expected, 'hex'), Buffer.from(received, 'hex')); }
  catch { return false; }
}

export function safePushSubscription(value: any): RecoveryLead['pushSubscription'] {
  if (!value || typeof value !== 'object' || typeof value.endpoint !== 'string' || !value.keys) return null;
  let url: URL;
  try { url = new URL(value.endpoint); } catch { return null; }
  const host = url.hostname.toLowerCase();
  const trusted =
    host === 'fcm.googleapis.com' ||
    host === 'updates.push.services.mozilla.com' ||
    host === 'web.push.apple.com' ||
    host.endsWith('.push.apple.com') ||
    host === 'notify.windows.com' ||
    host.endsWith('.notify.windows.com');
  if (url.protocol !== 'https:' || !trusted) return null;
  if (typeof value.keys.p256dh !== 'string' || typeof value.keys.auth !== 'string') return null;
  if (value.keys.p256dh.length > 200 || value.keys.auth.length > 100) return null;
  return {
    endpoint: url.toString(),
    expirationTime: typeof value.expirationTime === 'number' ? value.expirationTime : null,
    keys: { p256dh: value.keys.p256dh, auth: value.keys.auth }
  };
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char] || char);
}

export function siteUrl(): string {
  return (env('RECOVERY_SITE_URL') || 'https://reparaciondecelulares.vercel.app').replace(/\/$/, '');
}
