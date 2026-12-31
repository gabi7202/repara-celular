import { createHash, randomUUID } from 'node:crypto';
import {
  bodyOf, env, hmac, json, loadLead, redisCommand, safePushSubscription, saveLead, siteUrl,
  type RecoveryLead
} from './_shared';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return json(res, 405, { ok: false, message: 'Método no permitido.' });
  const body = bodyOf(req);

  if (body.action === 'contacted') {
    const id = typeof body.id === 'string' ? body.id : '';
    if (!/^[0-9a-f-]{36}$/i.test(id)) return json(res, 400, { ok: false });
    try {
      const lead = await loadLead(id);
      if (!lead || lead.status !== 'scheduled') return json(res, 200, { ok: true });
      lead.status = 'contact_opened';
      lead.pushSubscription = null;
      await saveLead(lead);
      if (lead.qstashMessageId && env('QSTASH_TOKEN')) {
        fetch('https://qstash.upstash.io/v2/messages/' + encodeURIComponent(lead.qstashMessageId), {
          method: 'DELETE',
          headers: { Authorization: 'Bearer ' + env('QSTASH_TOKEN') }
        }).catch(() => undefined);
      }
      return json(res, 200, { ok: true });
    } catch {
      return json(res, 503, { ok: false });
    }
  }

  if (body.action !== 'create') return json(res, 400, { ok: false, message: 'Solicitud no válida.' });
  if (body.website) return json(res, 200, { ok: true });

  const email = String(body.email || '').trim().toLowerCase();
  const model = String(body.model || '').trim().slice(0, 80);
  const service = String(body.service || '').trim().slice(0, 100);
  const option = String(body.option || '').trim().slice(0, 100);
  const pagePath = String(body.pagePath || '/').trim();
  if (!emailPattern.test(email) || email.length > 254 || body.consent !== true || !model || !service) {
    return json(res, 400, { ok: false, message: 'Revisa tu correo y confirma el consentimiento para recibir un único recordatorio.' });
  }
  if (!/^\/reparacion-iphone\/[a-z0-9-]+\/$/.test(pagePath)) {
    return json(res, 400, { ok: false, message: 'No pudimos identificar la ficha consultada.' });
  }
  if (!env('UPSTASH_REDIS_REST_URL') || !env('UPSTASH_REDIS_REST_TOKEN') ||
      !env('QSTASH_TOKEN') || !env('RECOVERY_WEBHOOK_SECRET') ||
      !env('RESEND_API_KEY') || !env('RECOVERY_FROM_EMAIL')) {
    return json(res, 503, { ok: false, message: 'El sistema de seguimiento todavía no está conectado. Puedes continuar con tu cotización por WhatsApp.' });
  }

  try {
    const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
    const rateKey = 'reparacel:recovery:rate:' + createHash('sha256').update(ip).digest('hex');
    const count = Number(await redisCommand('INCR', rateKey));
    if (count === 1) await redisCommand('EXPIRE', rateKey, 3600);
    if (count > 6) return json(res, 429, { ok: false, message: 'Ya registramos varias consultas desde este dispositivo. Inténtalo más tarde.' });
    const emailRateKey = 'reparacel:recovery:email:' + createHash('sha256').update(email).digest('hex');
    const emailCount = Number(await redisCommand('INCR', emailRateKey));
    if (emailCount === 1) await redisCommand('EXPIRE', emailRateKey, 86400);
    if (emailCount > 2) return json(res, 429, { ok: false, message: 'Ya se programaron recordatorios recientes para este correo. Revisa tu bandeja de entrada.' });

    const id = randomUUID();
    const now = Date.now();
    const lead: RecoveryLead = {
      id, email, model, service, option, pagePath,
      createdAt: now, dueAt: now + 30 * 60 * 1000,
      status: 'scheduled', emailSent: false, pushSent: false,
      pushSubscription: safePushSubscription(body.pushSubscription)
    };

    await saveLead(lead);
    const signature = hmac(id + ':' + now);
    const destination = siteUrl() + '/api/recovery-send';
    const publish = await fetch('https://qstash.upstash.io/v2/publish/' + destination, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + env('QSTASH_TOKEN'),
        'Content-Type': 'application/json',
        'Upstash-Delay': '30m',
        'Upstash-Retries': '5',
        'Upstash-Label': 'reparacel-abandoned-quote'
      },
      body: JSON.stringify({ id, createdAt: now, signature })
    });
    if (!publish.ok) {
      await redisCommand('DEL', 'reparacel:recovery:' + id);
      return json(res, 502, { ok: false, message: 'No pudimos poner tu recordatorio en la cola. Vuelve a intentarlo.' });
    }
    const publishResult = await publish.json() as { messageId?: string };
    lead.qstashMessageId = publishResult.messageId;
    await saveLead(lead);
    return json(res, 200, { ok: true, id, scheduledAt: lead.dueAt });
  } catch (error) {
    const code = error instanceof Error ? error.message : '';
    const message = code === 'REDIS_NOT_CONFIGURED' || code === 'RECOVERY_SECRET_NOT_CONFIGURED'
      ? 'El almacenamiento seguro todavía no está configurado.'
      : 'No pudimos programar el seguimiento. Inténtalo de nuevo.';
    return json(res, 503, { ok: false, message });
  }
}
