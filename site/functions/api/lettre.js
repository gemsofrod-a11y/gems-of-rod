// POST /api/lettre : inscription à la lettre d'information (consentement explicite).
import { json } from '../../lib/shop.js';

export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || '').trim().toLowerCase().slice(0, 120);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ error: 'Merci d\'indiquer une adresse email valide.' }, 400);
  if (body.consent !== true) return json({ error: 'Merci de cocher la case d\'accord.' }, 400);
  if (!env.ORDERS) return json({ error: 'L\'inscription sera ouverte très bientôt.' }, 503);
  await env.ORDERS.put('lettre:' + email, JSON.stringify({ email, date: new Date().toISOString(), source: 'site' }));
  return json({ ok: true });
}
