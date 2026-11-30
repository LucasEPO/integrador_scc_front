import { PLANS_SAMPLE } from '@/data/plans.sample';
import { REVIEWS_SAMPLE } from '@/data/reviews.sample';
import type { Plan, Review } from '@/types';


export function isDemoMode() {
  return !process.env.API_URL;
}

async function getJson(path: string): Promise<unknown> {
  const base = process.env.API_URL;
  if (!base) return null;
  try {
    const res = await fetch(`${base}${path}`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function getPlans(): Promise<Plan[]> {
  const data = await getJson('/plans');
  if (Array.isArray(data)) return data as Plan[];
  return isDemoMode() ? PLANS_SAMPLE : [];
}

export async function getReviews(): Promise<Review[]> {
  const data = await getJson('/reviews');
  if (Array.isArray(data)) return data as Review[];
  return isDemoMode() ? REVIEWS_SAMPLE : [];
}

export async function forwardToBackend(
  path: string,
  payload: unknown,
): Promise<{ status: number; body: unknown }> {
  const base = process.env.API_URL;

  if (!base) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { status: 200, body: { demo: true } };
  }

  try {
    const res = await fetch(`${base}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });
    const text = await res.text();
    let body: unknown = {};
    try {
      body = text ? JSON.parse(text) : {};
    } catch {
      body = {};
    }
    return { status: res.ok ? 200 : res.status, body };
  } catch {
    return { status: 502, body: { error: 'Serviço indisponível no momento.' } };
  }
}
