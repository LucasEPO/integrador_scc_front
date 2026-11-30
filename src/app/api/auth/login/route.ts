import { createHash, timingSafeEqual } from 'crypto';
import { NextResponse } from 'next/server';
import { COOKIE_NAME, SESSION_MAX_AGE, createSessionToken } from '@/lib/session';

const hash = (v: string) => createHash('sha256').update(v).digest();

export async function POST(request: Request) {
  const expected = process.env.ADMIN_PASSWORD;
  const secret = process.env.SESSION_SECRET;
  if (!expected || !secret) {
    return NextResponse.json({ error: 'Administração não configurada.' }, { status: 503 });
  }

  const body = (await request.json().catch(() => null)) as { password?: unknown } | null;
  const given = typeof body?.password === 'string' ? body.password : '';

  if (!timingSafeEqual(hash(given), hash(expected))) {
    await new Promise((r) => setTimeout(r, 600)); // atrasa tentativas seguidas
    return NextResponse.json({ error: 'Senha incorreta.' }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, await createSessionToken(secret), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}