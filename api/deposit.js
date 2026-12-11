export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST' });
  const { nominal, user } = req.body || {};
  const token = process.env.BOT_TOKEN;
  const admin = process.env.ADMIN_ID;
  const text = `💰 DEPOSIT BARU - NokosFaster\n\nUser: ${user || 'pekingcing'}\nNominal: Rp${Number(nominal||0).toLocaleString('id-ID')}\nMetode: GoPay Manual`;
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: admin, text })
  });
  const data = await r.json();
  return res.status(200).json({ ok: data.ok });
}
