import { adminFetch } from '@/lib/adminApi';

export async function GET() {
  return adminFetch('/reviews/all');
}