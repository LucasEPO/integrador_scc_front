import { NextResponse } from 'next/server';
import { forwardToBackend } from '@/lib/api';
import { validateContact } from '@/lib/validators';

// Recebe o pedido de contato do formulário, valida e repassa ao backend (POST /contact).
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Corpo da requisição inválido.' }, { status: 400 });
  }

  const parsed = validateContact(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 422 });
  }

  const result = await forwardToBackend('/contact', parsed.data);
  return NextResponse.json(result.body, { status: result.status });
}
