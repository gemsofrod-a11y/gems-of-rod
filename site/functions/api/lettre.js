// POST /api/lettre : inscription à la lettre d'information (consentement explicite).
// L'adresse est gardée dans KV (trace du consentement), puis ajoutée à la liste Brevo
// si BREVO_API_KEY et BREVO_LIST_ID sont réglés dans Cloudflare. Les envois, la
// désinscription en un clic et les statistiques se font dans Brevo.
import { json } from '../../lib/shop.js';

async function toBrevo(env, email) {
  if (!env.BREVO_API_KEY || !env.BREVO_LIST_ID) return false;
  try {
    const r = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
      // nouvelle inscription volontaire : le contact est (ré)autorisé à recevoir la lettre
      body: JSON.stringify({ email, listIds: [Number(env.BREVO_LIST_ID)], updateEnabled: true, emailBlacklisted: false }),
    });
    return r.status === 201 || r.status === 204;
  } catch { return false; }
}

export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || '').trim().toLowerCase().slice(0, 120);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ error: 'Merci d\'indiquer une adresse email valide.' }, 400);
  if (body.consent !== true) return json({ error: 'Merci de cocher la case d\'accord.' }, 400);
  if (!env.ORDERS) return json({ error: 'L\'inscription sera ouverte très bientôt.' }, 503);
  const brevo = await toBrevo(env, email);
  await env.ORDERS.put('lettre:' + email, JSON.stringify({ email, date: new Date().toISOString(), source: 'site', brevo }));
  return json({ ok: true });
}
