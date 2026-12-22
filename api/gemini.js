module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send('Method not allowed');
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify(req.body)
  });
  const text = await r.text();
  if (!r.ok) console.error('Gemini error', r.status, text);
  res.status(r.status).setHeader('Content-Type', 'application/json');
  res.send(text);
};
