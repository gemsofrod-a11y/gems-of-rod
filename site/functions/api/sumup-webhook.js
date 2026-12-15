// POST /api/sumup-webhook : SumUp signale qu'un paiement a changé d'état.
// On ne croit pas le message sur parole : l'état est relu chez SumUp.
import { json, sumup, refreshOrder } from '../../lib/shop.js';

export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => ({}));
  if (body.event_type !== 'CHECKOUT_STATUS_CHANGED' || !body.id || !env.ORDERS) return json({ ok: true });
  const { ok, data } = await sumup(env, `/v0.1/checkouts/${encodeURIComponent(body.id)}`);
  if (!ok || !data.checkout_reference) return json({ ok: true });
  const order = JSON.parse((await env.ORDERS.get('commande:' + data.checkout_reference)) || 'null');
  if (order && order.checkout_id === body.id) await refreshOrder(env, order);
  return json({ ok: true });
}
