export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'GET only' });

  const id = req.query.transactionId || req.query.id;
  if (!id) return res.status(400).json({ error: 'transactionId required' });

  const resp = await fetch(`https://api.paylorke.com/api/v1/merchants/payments/transactions/${encodeURIComponent(id)}`, {
    headers: { 'Authorization': `Bearer ${process.env.PAYLORKE_API_KEY}`, 'Content-Type': 'application/json' }
  });
  const data = await resp.json();
  return res.status(resp.status).json(data);
}
