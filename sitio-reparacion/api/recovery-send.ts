import { hmac, json, loadLead, saveLead, signatureMatches, siteUrl, env, escapeHtml } from './_shared';
import { sendWebPush } from './_webpush';

export const config = { api: { bodyParser: { sizeLimit: '32kb' } } };

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return json(res, 405, { ok: false });
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const id = typeof body.id === 'string' ? body.id : '';
  const createdAt = Number(body.createdAt);
  if (!/^[0-9a-f-]{36}$/i.test(id) || !Number.isFinite(createdAt)) return json(res, 400, { ok: false });
  let expected = '';
  try { expected = hmac(id + ':' + createdAt); } catch { return json(res, 503, { ok: false }); }
  if (!signatureMatches(expected, String(body.signature || ''))) return json(res, 401, { ok: false });

  try {
    const lead = await loadLead(id);
    if (!lead || lead.status !== 'scheduled' || lead.createdAt !== createdAt) return json(res, 200, { ok: true, skipped: true });

    if (!lead.emailSent) {
      const apiKey = env('RESEND_API_KEY');
      const from = env('RECOVERY_FROM_EMAIL');
      if (!apiKey || !from) return json(res, 503, { ok: false, reason: 'EMAIL_NOT_CONFIGURED' });
      const pageUrl = new URL(lead.pagePath, siteUrl()).toString();
      const unsubscribeSignature = hmac(id + ':' + lead.email);
      const unsubscribeUrl = siteUrl() + '/api/recovery-unsubscribe?id=' + encodeURIComponent(id) + '&sig=' + unsubscribeSignature;
      const model = escapeHtml(lead.model);
      const service = escapeHtml(lead.service);
      const option = lead.option ? ' · ' + escapeHtml(lead.option) : '';
      const html = `<!doctype html><html lang="es"><body style="margin:0;background:#f3f6fb;font-family:Arial,sans-serif;color:#071226"><div style="max-width:600px;margin:32px auto;padding:28px;background:#fff;border-radius:22px"><p style="font-size:11px;font-weight:bold;letter-spacing:2px;color:#0b63f6">REPARACEL · TAPACHULA</p><h1 style="font-size:25px;line-height:1.2">Tu cotización sigue aquí.</h1><p style="font-size:15px;line-height:1.6;color:#475569">Estabas consultando <strong>${model}</strong> para <strong>${service}${option}</strong>. Guardamos esta selección para que puedas retomarla sin empezar de cero.</p><a href="${pageUrl}" style="display:inline-block;padding:14px 20px;border-radius:12px;background:#071226;color:#fff;text-decoration:none;font-weight:bold">Retomar mi cotización</a><p style="margin-top:28px;font-size:12px;color:#64748b">Este es un único recordatorio solicitado por ti; no es una suscripción a publicidad.</p><p style="font-size:11px;color:#94a3b8"><a href="${unsubscribeUrl}" style="color:#64748b">Cancelar este recordatorio</a></p></div></body></html>`;
      const emailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + apiKey,
          'Content-Type': 'application/json',
          'Idempotency-Key': 'reparacel-recovery-' + id
        },
        body: JSON.stringify({
          from,
          to: [lead.email],
          subject: 'ReparaCel · Tu cotización de ' + lead.model + ' sigue aquí',
          html,
          text: 'Estabas consultando ' + lead.model + ' · ' + lead.service + (lead.option ? ' · ' + lead.option : '') + '. Retoma tu cotización: ' + pageUrl + '. Cancela el recordatorio: ' + unsubscribeUrl,
          headers: {
            'List-Unsubscribe': '<' + unsubscribeUrl + '>',
            'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click'
          }
        })
      });
      if (!emailResponse.ok) return json(res, 502, { ok: false, reason: 'EMAIL_DELIVERY_FAILED' });
      lead.emailSent = true;
      await saveLead(lead);
    }

    if (lead.pushSubscription && !lead.pushSent) {
      try {
        await sendWebPush(lead.pushSubscription, {
          title: 'ReparaCel · Tu cotización sigue aquí',
          body: lead.model + ' · ' + lead.service + (lead.option ? ' · ' + lead.option : '') + '. Retoma tu consulta cuando quieras.',
          url: lead.pagePath,
          tag: 'reparacel-recovery-' + id
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : '';
        if (message === 'PUSH_SUBSCRIPTION_GONE') {
          lead.pushSubscription = null;
        } else {
          return json(res, 502, { ok: false, reason: 'PUSH_DELIVERY_FAILED' });
        }
      }
      lead.pushSent = true;
      await saveLead(lead);
    }

    lead.status = 'sent';
    await saveLead(lead);
    return json(res, 200, { ok: true, emailSent: lead.emailSent, pushSent: lead.pushSent });
  } catch {
    return json(res, 503, { ok: false });
  }
}
