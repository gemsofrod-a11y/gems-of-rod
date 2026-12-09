// GET /api/commande?ref=GOR-… : état d'une commande pour la page de remerciement.
// Ne renvoie aucune coordonnée du client.
import { json, refreshOrder } from '../../lib/shop.js';

export async function onRequestGet({ request, env }) {
  const ref = new URL(request.url).searchParams.get('ref') || '';
  if (!/^GOR-\d{8}-[A-Z0-9]{1,8}$/.test(ref) || !env.ORDERS) return json({ error: 'Commande introuvable.' }, 404);
  let order = JSON.parse((await env.ORDERS.get('commande:' + ref)) || 'null');
  if (!order) return json({ error: 'Commande introuvable.' }, 404);
  order = await refreshOrder(env, order);
  return json({ ref: order.ref, status: order.status, total: order.total, shipping: order.shipping, items: order.items.map(i => ({ name: i.name, price: i.price, slug: i.slug })), sold: order.sold || [] });
}
