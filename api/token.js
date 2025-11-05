export default async function handler(req, res) {
  try {
    // Accept either query `?token=` or /api/token?token=...
    const token = (req.query && req.query.token) || '';

    if (!token) {
      return res.status(400).json({ error: 'missing token query param' });
    }

    // Read secret from env (we will set this in Vercel dashboard)
    

    const targetUrl = `https://agueswa.com/v1api/v3/tokens/${token.toLowerCase()}-bsc`;

    // Forward the request
    const r = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        'X-Auth': '1824d7a8dbbd67da8f3c7b989f537c161762062630986981173',
        'Content-Type': 'application/json',
      },
    });

    // Pass through status + JSON body
    const text = await r.text(); // get raw text so we can forward non-json too
    // Optional: cache successful responses for short period
    if (r.ok) {
      // Cache for 10 seconds (adjust as needed)
      res.setHeader('Cache-Control', 's-maxage=10, stale-while-revalidate=30');
    }

    // Allow calls from mobile apps / browsers if needed
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');

    res.status(r.status).send(text);
  } catch (err) {
    console.error('proxy error', err);
    res.status(500).json({ error: 'proxy_error', message: String(err) });
  }
}
