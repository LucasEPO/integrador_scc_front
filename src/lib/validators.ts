import type { ContactPayload, ReviewPayload } from '@/types';

type Ok<T> = { ok: true; data: T };
type Fail = { ok: false; error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

const fail = (error: string): Fail => ({ ok: false, error });

export function validateReview(input: unknown): Ok<ReviewPayload> | Fail {
  const b = (input ?? {}) as Record<string, unknown>;
  const name = text(b.name, 80);
  const company = text(b.company, 80);
  const body = text(b.text, 600);
  const rating = Number(b.rating);

  if (!name) return fail('Informe seu nome.');
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return fail('Escolha uma nota de 1 a 5.');
  if (body.length < 10) return fail('Conte um pouco mais sobre a sua experiência.');
  if (b.consent !== true) return fail('É preciso autorizar a publicação.');

  return { ok: true, data: { name, company, rating, text: body, consent: true } };
}

export function validateContact(input: unknown): Ok<ContactPayload> | Fail {
  const b = (input ?? {}) as Record<string, unknown>;
  const name = text(b.name, 80);
  const email = text(b.email, 120);
  const phone = text(b.phone, 30);
  const company = text(b.company, 80);
  const plan = text(b.plan, 40) || 'nao-sei';
  const billing = b.billing === 'anual' ? 'anual' : 'mensal';
  const message = text(b.message, 1000);

  if (!name) return fail('Informe seu nome.');
  if (!EMAIL.test(email)) return fail('Informe um e-mail válido.');
  if (message.length < 10) return fail('Conte um pouco mais na mensagem.');
  if (b.consent !== true) return fail('É preciso concordar com o contato.');

  return { ok: true, data: { name, email, phone, company, plan, billing, message, consent: true } };
}
