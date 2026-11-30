import { NextResponse } from 'next/server';
import { adminFetch } from '@/lib/adminApi';

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Ctx) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: 'Id inválido.' }, { status: 400 });

  const body = (await request.json().catch(() => null)) as { approved?: unknown } | null;
  if (typeof body?.approved !== 'boolean') {
    return NextResponse.json({ error: 'Informe approved (true ou false).' }, { status: 422 });
  }
  return adminFetch(`/reviews/${id}`, { method: 'PATCH', body: JSON.stringify({ approved: body.approved }) });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: 'Id inválido.' }, { status: 400 });
  return adminFetch(`/reviews/${id}`, { method: 'DELETE' });
}