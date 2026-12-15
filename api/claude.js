export default async function handler(req, res) {
  const origin = req.headers.origin;
  const isAllowed = !origin || origin.includes('localhost') || origin.includes('127.0.0.1') || origin.endsWith('.vercel.app') || origin.endsWith('nko.app');
  if (origin && isAllowed) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({ error: 'ANTHROPIC_API_KEY not configured on server' });
  }

  try {
    const { system, messages, max_tokens = 8000 } = req.body;
    // claude-3-5-sonnet-20241022 has been retired by Anthropic, and asking for it now returns 404
    // ("model not found"), which broke invoice reading on Purchase Orders, the AI Builder and the
    // AI script breakdown. Try the configured model first, then current models, and only move on
    // when Anthropic says the model itself does not exist.
    const models = [...new Set([process.env.ANTHROPIC_MODEL, 'claude-sonnet-5-5', 'claude-sonnet-4-5'].filter(Boolean))];

    let response;
    for (const model of models) {
      response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({ model, max_tokens, system, messages }),
      });
      if (response.status !== 404) break;
      const notFound = await response.clone().text();
      if (!/model/i.test(notFound)) break; // a 404 that is not about the model: report it as is
    }

    if (!response.ok) {
      const err = await response.text();
      return res.status(response.status).json({ error: err });
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
