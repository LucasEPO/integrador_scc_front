'use client';

import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Stars } from '@/components/ui/Stars';
import { cn } from '@/lib/cn';

interface AdminReview {
  id: number;
  name: string;
  company: string;
  rating: number;
  text: string;
  approved: boolean;
  createdAt: string;
}

interface AdminContact {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  plan: string;
  billing: string;
  message: string;
  handled: boolean;
  createdAt: string;
}

type Tab = 'contacts' | 'reviews';
type Filter = 'pending' | 'done' | 'all';

const NEW_WINDOW_MS = 48 * 60 * 60 * 1000; // "Novo" = chegou nas últimas 48 horas
const dateFmt = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, headers: { 'Content-Type': 'application/json' } });
  if (res.status === 401) {
    window.location.href = '/admin/login';
    throw new Error('401');
  }
  if (!res.ok) throw new Error(String(res.status));
  return res.json() as Promise<T>;
}

function contactStatus(c: AdminContact) {
  if (c.handled) return { label: 'Respondido', cls: 'bg-ok-bg text-ok' };
  const fresh = Date.now() - new Date(c.createdAt).getTime() < NEW_WINDOW_MS;
  return fresh
    ? { label: 'Novo', cls: 'bg-violet text-white' }
    : { label: 'Pendente', cls: 'bg-lilac text-violet-deep' };
}

function Badge({ label, cls }: { label: string; cls: string }) {
  return <span className={cn('rounded-full px-2.5 py-1 font-mono text-xs font-medium', cls)}>{label}</span>;
}

function DeleteButton({ onConfirm }: { onConfirm: () => void }) {
  const [ask, setAsk] = useState(false);
  if (!ask) {
    return (
      <Button size="sm" variant="ghost" onClick={() => setAsk(true)}>
        Excluir
      </Button>
    );
  }
  return (
    <span className="flex gap-2">
      <Button size="sm" onClick={onConfirm}>
        Confirmar exclusão
      </Button>
      <Button size="sm" variant="ghost" onClick={() => setAsk(false)}>
        Cancelar
      </Button>
    </span>
  );
}

export function AdminPanel() {
  const [tab, setTab] = useState<Tab>('contacts');
  const [filter, setFilter] = useState<Filter>('pending');
  const [contacts, setContacts] = useState<AdminContact[]>([]);
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [c, r] = await Promise.all([
        api<AdminContact[]>('/api/admin/contacts'),
        api<AdminReview[]>('/api/admin/reviews'),
      ]);
      setContacts(c);
      setReviews(r);
    } catch {
      setError('Não foi possível carregar os dados. Confira se a API está no ar.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function setHandled(id: number, handled: boolean) {
    try {
      const updated = await api<AdminContact>(`/api/admin/contacts/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ handled }),
      });
      setContacts((list) => list.map((c) => (c.id === id ? updated : c)));
    } catch {
      setError('Não foi possível atualizar o contato.');
    }
  }

  async function removeContact(id: number) {
    try {
      await api(`/api/admin/contacts/${id}`, { method: 'DELETE' });
      setContacts((list) => list.filter((c) => c.id !== id));
    } catch {
      setError('Não foi possível excluir o contato.');
    }
  }

  async function setApproved(id: number, approved: boolean) {
    try {
      const updated = await api<AdminReview>(`/api/admin/reviews/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ approved }),
      });
      setReviews((list) => list.map((r) => (r.id === id ? updated : r)));
    } catch {
      setError('Não foi possível atualizar a avaliação.');
    }
  }

  async function removeReview(id: number) {
    try {
      await api(`/api/admin/reviews/${id}`, { method: 'DELETE' });
      setReviews((list) => list.filter((r) => r.id !== id));
    } catch {
      setError('Não foi possível excluir a avaliação.');
    }
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/admin/login';
  }

  const pendingContacts = contacts.filter((c) => !c.handled).length;
  const pendingReviews = reviews.filter((r) => !r.approved).length;

  const show = (done: boolean) => filter === 'all' || (filter === 'done') === done;
  const visibleContacts = contacts.filter((c) => show(c.handled));
  const visibleReviews = reviews.filter((r) => show(r.approved));

  const filters: { value: Filter; label: string }[] =
    tab === 'contacts'
      ? [
          { value: 'pending', label: 'Pendentes' },
          { value: 'done', label: 'Respondidos' },
          { value: 'all', label: 'Todos' },
        ]
      : [
          { value: 'pending', label: 'Aguardando' },
          { value: 'done', label: 'Aprovadas' },
          { value: 'all', label: 'Todas' },
        ];

  return (
    <div className="wrap py-8">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[1.8rem] font-extrabold">Administração SCC</h1>
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" onClick={load} disabled={loading}>
            {loading ? 'Atualizando…' : 'Atualizar'}
          </Button>
          <Button size="sm" variant="ghost" onClick={logout}>
            Sair
          </Button>
        </div>
      </header>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" className="inline-flex gap-1 rounded-xl border border-line bg-white p-1">
          {(
            [
              { value: 'contacts', label: 'Contatos', count: pendingContacts },
              { value: 'reviews', label: 'Avaliações', count: pendingReviews },
            ] as const
          ).map((t) => (
            <button
              key={t.value}
              role="tab"
              aria-selected={tab === t.value}
              onClick={() => {
                setTab(t.value);
                setFilter('pending');
              }}
              className={cn(
                'cursor-pointer rounded-[9px] px-4 py-2 text-sm font-bold transition-colors',
                tab === t.value ? 'bg-violet text-white' : 'text-ink-2 hover:text-violet',
              )}
            >
              {t.label}
              {t.count > 0 && (
                <span className={cn('ml-2 rounded-full px-2 py-0.5 text-xs', tab === t.value ? 'bg-white/25' : 'bg-lilac text-violet-deep')}>
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="inline-flex gap-1" role="group" aria-label="Filtro">
          {filters.map((f) => (
            <button
              key={f.value}
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                'cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-bold transition-colors',
                filter === f.value ? 'border-violet bg-lilac text-violet-deep' : 'border-line bg-white text-ink-2 hover:text-violet',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p role="alert" className="mb-4 rounded-[10px] bg-white p-3 text-[.92rem] font-bold text-[#b3261e]">
          {error}
        </p>
      )}

      {tab === 'contacts' ? (
        <ul className="grid gap-3">
          {visibleContacts.map((c) => {
            const st = contactStatus(c);
            return (
              <li key={c.id} className="grid gap-3 rounded-[14px] border border-line bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <b className="text-[1.05rem]">{c.name}</b>
                    <Badge {...st} />
                  </div>
                  <span className="font-mono text-xs text-ink-2">{dateFmt.format(new Date(c.createdAt))}</span>
                </div>
                <p className="text-[.92rem] text-ink-2 wrap-anywhere">
                  <a className="text-violet-deep underline" href={`mailto:${c.email}`}>
                    {c.email}
                  </a>
                  {c.phone && ` · ${c.phone}`}
                  {c.company && ` · ${c.company}`}
                  {` · Plano: ${c.plan} (${c.billing})`}
                </p>
                <p className="whitespace-pre-wrap wrap-anywhere">{c.message}</p>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant={c.handled ? 'ghost' : 'solid'} onClick={() => setHandled(c.id, !c.handled)}>
                    {c.handled ? 'Reabrir' : 'Marcar como respondido'}
                  </Button>
                  <DeleteButton onConfirm={() => removeContact(c.id)} />
                </div>
              </li>
            );
          })}
          {!loading && visibleContacts.length === 0 && <Empty text="Nenhum contato nesta lista." />}
        </ul>
      ) : (
        <ul className="grid gap-3">
          {visibleReviews.map((r) => (
            <li key={r.id} className="grid gap-3 rounded-[14px] border border-line bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-3">
                  <b className="text-[1.05rem]">{r.name}</b>
                  <Stars value={r.rating} />
                  <Badge
                    label={r.approved ? 'Aprovada' : 'Aguardando'}
                    cls={r.approved ? 'bg-ok-bg text-ok' : 'bg-lilac text-violet-deep'}
                  />
                </div>
                <span className="font-mono text-xs text-ink-2">{dateFmt.format(new Date(r.createdAt))}</span>
              </div>
              {r.company && <p className="text-[.92rem] text-ink-2">{r.company}</p>}
              <p className="whitespace-pre-wrap wrap-anywhere">{r.text}</p>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant={r.approved ? 'ghost' : 'solid'} onClick={() => setApproved(r.id, !r.approved)}>
                  {r.approved ? 'Despublicar' : 'Aprovar e publicar'}
                </Button>
                <DeleteButton onConfirm={() => removeReview(r.id)} />
              </div>
            </li>
          ))}
          {!loading && visibleReviews.length === 0 && <Empty text="Nenhuma avaliação nesta lista." />}
        </ul>
      )}
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <li className="rounded-[14px] border border-dashed border-line bg-white p-8 text-center text-ink-2">{text}</li>;
}