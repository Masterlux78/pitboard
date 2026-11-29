// Lille proxy til "Mine aktier": henter kurser fra Yahoo Finance og tilføjer CORS-headers,
// så appen på GitHub Pages kan læse dem. Kun Yahoo-adresser er tilladt.
const ALLOWED_HOSTS = ['query1.finance.yahoo.com', 'query2.finance.yahoo.com'];
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Max-Age': '86400',
};

export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (request.method !== 'GET') return new Response('Kun GET', { status: 405, headers: CORS });

    const target = new URL(request.url).searchParams.get('url');
    let url;
    try { url = new URL(target); } catch { return new Response('Brug ?url=<Yahoo-adresse>', { status: 400, headers: CORS }); }
    if (url.protocol !== 'https:' || !ALLOWED_HOSTS.includes(url.hostname)) {
      return new Response('Adressen er ikke tilladt', { status: 403, headers: CORS });
    }

    let upstream;
    try {
      upstream = await fetch(url.toString(), {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; aktier-proxy)', Accept: 'application/json' },
        cf: { cacheTtl: 10, cacheEverything: true },
      });
    } catch (e) {
      return new Response('Yahoo svarede ikke', { status: 502, headers: CORS });
    }
    const headers = new Headers(CORS);
    headers.set('Content-Type', upstream.headers.get('Content-Type') || 'application/json');
    headers.set('Cache-Control', 'public, max-age=10');
    return new Response(upstream.body, { status: upstream.status, headers });
  },
};
