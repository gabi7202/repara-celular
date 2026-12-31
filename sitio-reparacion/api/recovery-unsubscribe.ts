import { bodyOf, hmac, json, loadLead, saveLead, signatureMatches } from './_shared';

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET' && req.method !== 'POST') return json(res, 405, { ok: false });
  const body = bodyOf(req);
  const id = String(req.query?.id || body.id || '');
  const signature = String(req.query?.sig || body.sig || '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) return json(res, 400, { ok: false });
  try {
    const lead = await loadLead(id);
    if (!lead) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.end('<!doctype html><html lang="es"><meta name="viewport" content="width=device-width"><title>ReparaCel</title><p>Este recordatorio ya no está activo.</p></html>');
    }
    if (!signatureMatches(hmac(id + ':' + lead.email), signature)) return json(res, 403, { ok: false });
    lead.status = 'unsubscribed';
    lead.pushSubscription = null;
    lead.email = '';
    await saveLead(lead);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    return res.end('<!doctype html><html lang="es"><meta name="viewport" content="width=device-width"><title>Recordatorio cancelado · ReparaCel</title><body style="font-family:Arial,sans-serif;background:#f3f6fb;padding:32px;color:#071226"><main style="max-width:480px;margin:8vh auto;background:#fff;padding:28px;border-radius:20px"><h1>Recordatorio cancelado</h1><p>No enviaremos el seguimiento pendiente de ReparaCel.</p></main></body></html>');
  } catch {
    return json(res, 503, { ok: false });
  }
}
