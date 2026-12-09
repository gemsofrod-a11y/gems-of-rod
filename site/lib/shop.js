// Outils partagés par les fonctions Cloudflare de la boutique (site/functions).
// Aucune clé ici : SUMUP_API_KEY, SUMUP_MERCHANT_CODE, RESEND_API_KEY et MAIL_FROM
// sont des variables du projet Cloudflare, les commandes vivent dans le KV ORDERS.
import catalogue from '../data/catalogue.json';
import maison from '../data/maison.json';

export { catalogue, maison };

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

export const round = n => Math.round(n * 100) / 100;
export const eur = n => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Frais de port d'un pays (code ISO à 2 lettres), ou null si on n'y livre pas.
export function shippingFor(country) {
  const z = (maison.livraison || {})[country];
  return z && typeof z.prix === 'number' ? z.prix : null;
}

const str = (v, max) => String(v ?? '').trim().slice(0, max);

// Coordonnées saisies par le client, vérifiées et bornées.
export function readCustomer(c = {}) {
  const out = {
    prenom: str(c.prenom, 60), nom: str(c.nom, 60), email: str(c.email, 120).toLowerCase(),
    telephone: str(c.telephone, 30), adresse: str(c.adresse, 120), complement: str(c.complement, 120),
    code_postal: str(c.code_postal, 12), ville: str(c.ville, 80), pays: str(c.pays, 2).toUpperCase(),
    message: str(c.message, 1000),
  };
  if (!out.prenom || !out.nom) return { error: 'Merci d\'indiquer votre prénom et votre nom.' };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(out.email)) return { error: 'Merci d\'indiquer une adresse email valide.' };
  if (!out.adresse || !out.code_postal || !out.ville) return { error: 'Merci de compléter l\'adresse de livraison.' };
  return out;
}

export const reference = () => {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  const rnd = crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase().slice(0, 5);
  return `GOR-${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}-${rnd}`;
};

export async function sumup(env, path, init = {}) {
  const r = await fetch('https://api.sumup.com' + path, {
    ...init,
    headers: { Authorization: `Bearer ${env.SUMUP_API_KEY}`, 'Content-Type': 'application/json', ...(init.headers || {}) },
  });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, data };
}

// Met à jour une commande d'après l'état réel du paiement chez SumUp.
// Renvoie la commande (éventuellement mise à jour) ; envoie les emails au passage à « payée ».
export async function refreshOrder(env, order) {
  if (!order || order.status === 'PAYEE' || !order.checkout_id) return order;
  const { ok, data } = await sumup(env, `/v0.1/checkouts/${encodeURIComponent(order.checkout_id)}`);
  if (!ok) return order;
  const before = order.status;
  if (data.status === 'PAID') order.status = 'PAYEE';
  else if (data.status === 'FAILED') order.status = 'ECHOUEE';
  else if (data.status === 'EXPIRED') order.status = 'EXPIREE';
  if (order.status === before) return order;
  order.updated = new Date().toISOString();
  if (order.status === 'PAYEE') {
    order.transaction_code = data.transaction_code || '';
    for (const it of order.items) await env.ORDERS.put('vendu:' + it.slug, order.ref);
  }
  await env.ORDERS.put('commande:' + order.ref, JSON.stringify(order));
  if (order.status === 'PAYEE') await notify(env, order).catch(() => {});
  return order;
}

// Emails de confirmation (client) et d'alerte (maison), si Resend est configuré.
async function notify(env, order) {
  if (!env.RESEND_API_KEY || !env.MAIL_FROM) return;
  const c = order.customer;
  const lines = order.items.map(i => `<tr><td style="padding:6px 0">${esc(i.name)}</td><td style="padding:6px 0;text-align:right">${eur(i.price)}</td></tr>`).join('');
  const table = `<table style="width:100%;border-collapse:collapse">${lines}
<tr><td style="padding:6px 0">Livraison</td><td style="padding:6px 0;text-align:right">${eur(order.shipping)}</td></tr>
<tr><td style="padding:6px 0"><b>Total payé</b></td><td style="padding:6px 0;text-align:right"><b>${eur(order.total)}</b></td></tr></table>`;
  const address = [c.prenom + ' ' + c.nom, c.adresse, c.complement, c.code_postal + ' ' + c.ville, c.pays].filter(Boolean).map(esc).join('<br>');
  const send = (to, subject, html) => fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM, to: [to], reply_to: maison.email || undefined, subject, html }),
  });
  await send(c.email, `Votre commande ${order.ref} – Gems of Rod`,
    `<p>Madame, Monsieur,</p><p>Nous vous remercions pour votre commande <b>${esc(order.ref)}</b>, dont le paiement a bien été reçu.</p>${table}
<p>Elle sera expédiée par ${esc((maison.conditions || [])[0] || 'Colissimo suivi et assuré')} à l'adresse suivante :<br>${address}</p>
<p>Vous recevrez le numéro de suivi dès l'expédition. Pour toute question, il suffit de répondre à ce message.</p>
<p>Avec mes sincères salutations,<br>L'équipe Gems of Rod</p>`);
  if (maison.email) await send(maison.email, `Nouvelle commande payée ${order.ref} (${eur(order.total)})`,
    `<p>Commande <b>${esc(order.ref)}</b> payée (transaction SumUp ${esc(order.transaction_code)}).</p>${table}
<p><b>Livraison</b><br>${address}<br>${esc(c.email)}${c.telephone ? ' – ' + esc(c.telephone) : ''}</p>
${c.message ? `<p><b>Message du client</b><br>${esc(c.message)}</p>` : ''}
<p>Ces pièces sont désormais affichées « vendues » au paiement ; pensez à mettre à jour le stock SumUp et l'app Gestion.</p>`);
}
