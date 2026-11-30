export async function adminFetch(path: string, init: RequestInit = {}) {
  const base = process.env.API_URL;
  const key = process.env.ADMIN_API_KEY;
  if (!base || !key) {
    return Response.json({ error: 'API não configurada.' }, { status: 503 });
  }

  try {
    const res = await fetch(`${base}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'x-api-key': key,
        ...init.headers,
      },
      cache: 'no-store',
    });
    const text = await res.text();
    return new Response(text, { status: res.status, headers: { 'Content-Type': 'application/json' } });
  } catch {
    return Response.json({ error: 'API indisponível.' }, { status: 502 });
  }
}