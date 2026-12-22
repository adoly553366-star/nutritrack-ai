// The key stays on the server (Netlify environment variable GEMINI_API_KEY).
const MODEL = 'gemini-3.5-flash-lite';

export default async (req) => {
    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
    const key = process.env.GEMINI_API_KEY;
    if (!key) return Response.json({ error: 'GEMINI_API_KEY is not set' }, { status: 500 });

    const body = await req.text();
    if (body.length > 4_000_000) return new Response('Request too large', { status: 413 });

    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body
    });
    if (!res.ok) console.error('Gemini error', res.status, await res.clone().text());
    return new Response(res.body, { status: res.status, headers: { 'Content-Type': 'application/json' } });
};

export const config = {
    path: '/api/gemini',
    rateLimit: { windowLimit: 15, windowSize: 60, aggregateBy: ['ip', 'domain'] }
};
