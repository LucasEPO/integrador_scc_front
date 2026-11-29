import { NextResponse } from 'next/server';
import { forwardToBackend } from '@/lib/api';
import { validateReview } from '@/lib/validators';

// Recebe a avaliação do formulário, valida e repassa ao backend (POST /reviews).
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Corpo da requisição inválido.' }, { status: 400 });
  }

  const parsed = validateReview(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 422 });
  }

  const result = await forwardToBackend('/reviews', parsed.data);
  return NextResponse.json(result.body, { status: result.status });
}
