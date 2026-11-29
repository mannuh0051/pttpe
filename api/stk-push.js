export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  const { phone, amount, reference } = req.body || {};
  if (!phone || !amount || !reference) return res.status(400).json({ error: 'phone, amount, reference required' });

  const payload = { phone, amount: Number(amount), reference };
  if (process.env.PAYLORKE_CHANNEL_ID) payload.channelId = process.env.PAYLORKE_CHANNEL_ID;

  const resp = await fetch('https://api.paylorke.com/api/v1/merchants/payments/stk-push', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${process.env.PAYLORKE_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await resp.json();
  return res.status(resp.status).json(data);
}
