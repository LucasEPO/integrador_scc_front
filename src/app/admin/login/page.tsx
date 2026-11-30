'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { controlClass, Field } from '@/components/ui/Field';
import { FormMessage, IDLE, type Status } from '@/components/ui/FormMessage';

export default function LoginPage() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>(IDLE);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get('password') ?? '');
    setStatus({ kind: 'sending', text: '' });

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    }).catch(() => null);

    if (res?.ok) {
      router.replace('/admin');
      router.refresh();
      return;
    }
    setStatus({
      kind: 'err',
      text: res?.status === 401 ? 'Senha incorreta.' : 'Não foi possível entrar agora.',
    });
  }

  return (
    <main className="wrap grid min-h-screen place-items-center py-10">
      <form
        onSubmit={onSubmit}
        className="grid w-full max-w-sm gap-4 rounded-[18px] border border-line bg-white p-7 shadow-card"
      >
        <h1 className="text-2xl font-extrabold">Administração</h1>
        <Field label="Senha" required>
          <input className={controlClass} type="password" name="password" required autoComplete="current-password" autoFocus />
        </Field>
        <Button type="submit" block disabled={status.kind === 'sending'}>
          {status.kind === 'sending' ? 'Entrando…' : 'Entrar'}
        </Button>
        <FormMessage status={status} />
      </form>
    </main>
  );
}