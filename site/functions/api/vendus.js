// GET /api/vendus : pièces déjà payées en ligne, pour les afficher « vendues ».
import { json } from '../../lib/shop.js';

export async function onRequestGet({ env }) {
  if (!env.ORDERS) return json({ vendus: [] });
  const out = [];
  let cursor;
  do {
    const page = await env.ORDERS.list({ prefix: 'vendu:', cursor });
    out.push(...page.keys.map(k => k.name.slice(6)));
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return new Response(JSON.stringify({ vendus: out }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=60' } });
}
