'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { controlClass, Field, Honeypot } from '@/components/ui/Field';
import { DemoNotice, FormMessage, IDLE, type Status } from '@/components/ui/FormMessage';
import { StarRating } from '@/components/ui/StarRating';
import { formField } from '@/lib/format';

export function ReviewForm({ demo }: { demo: boolean }) {
  const [status, setStatus] = useState<Status>(IDLE);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Campo armadilha: se um robô preencheu, descarta sem avisar.
    if (formField(fd, 'website')) {
      form.reset();
      return;
    }

    setStatus({ kind: 'sending', text: '' });
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formField(fd, 'name'),
          company: formField(fd, 'company'),
          rating: Number(fd.get('rating')),
          text: formField(fd, 'text'),
          consent: true,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: 'ok', text: 'Obrigado! Recebemos sua avaliação e ela será publicada depois de revisada.' });
    } catch {
      setStatus({ kind: 'err', text: 'Não foi possível enviar agora. Tente novamente em instantes.' });
    }
  }

  const sending = status.kind === 'sending';

  return (
    <form onSubmit={onSubmit} className="relative grid gap-3.5">
      <Honeypot />
      <StarRating />

      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field label="Nome" required>
          <input className={controlClass} type="text" id="r-name" name="name" required maxLength={80} autoComplete="name" />
        </Field>
        <Field label="Empresa">
          <input className={controlClass} type="text" id="r-company" name="company" maxLength={80} autoComplete="organization" />
        </Field>
      </div>

      <Field label="Sua experiência" required>
        <textarea
          className={`${controlClass} min-h-27.5 resize-y`}
          id="r-text"
          name="text"
          required
          minLength={10}
          maxLength={600}
          placeholder="O que mudou na rotina da sua equipe?"
        />
      </Field>

      <label className="flex items-start gap-2.5 text-[.88rem] text-ink-2">
        <input type="checkbox" name="consent" required className="mt-1 flex-none accent-violet" />
        Autorizo a publicação do meu nome, empresa e comentário.
      </label>

      <Button type="submit" block disabled={sending}>
        {sending ? 'Enviando…' : 'Enviar avaliação'}
      </Button>
      <FormMessage status={status} />
      {demo && <DemoNotice />}
    </form>
  );
}
