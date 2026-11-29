'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { controlClass, Field, Honeypot } from '@/components/ui/Field';
import { DemoNotice, FormMessage, IDLE, type Status } from '@/components/ui/FormMessage';
import { useContactIntent } from '@/context/ContactIntent';
import { formField } from '@/lib/format';
import type { Billing, Plan } from '@/types';

export function ContactForm({ plans, demo }: { plans: Pick<Plan, 'id' | 'name'>[]; demo: boolean }) {
  const { intent } = useContactIntent();
  const [plan, setPlan] = useState('nao-sei');
  const [billing, setBilling] = useState<Billing>('mensal');
  const [status, setStatus] = useState<Status>(IDLE);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (intent.nonce === 0) return;
    setPlan(intent.plan);
    setBilling(intent.billing);
    const t = window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
    return () => window.clearTimeout(t);
  }, [intent]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    if (formField(fd, 'website')) {
      form.reset();
      return;
    }

    setStatus({ kind: 'sending', text: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formField(fd, 'name'),
          email: formField(fd, 'email'),
          phone: formField(fd, 'phone'),
          company: formField(fd, 'company'),
          plan,
          billing,
          message: formField(fd, 'message'),
          consent: true,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setPlan('nao-sei');
      setBilling('mensal');
      setStatus({ kind: 'ok', text: 'Mensagem enviada. Retornamos pelo e-mail informado.' });
    } catch {
      setStatus({ kind: 'err', text: 'Não foi possível enviar agora. Tente novamente em instantes.' });
    }
  }

  const sending = status.kind === 'sending';

  return (
    <form onSubmit={onSubmit} className="relative grid gap-3.5">
      <Honeypot />

      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field label="Nome" required>
          <input ref={nameRef} className={controlClass} type="text" id="c-name" name="name" required maxLength={80} autoComplete="name" />
        </Field>
        <Field label="E-mail" required>
          <input className={controlClass} type="email" id="c-email" name="email" required maxLength={120} autoComplete="email" />
        </Field>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field label="Telefone">
          <input className={controlClass} type="tel" id="c-phone" name="phone" maxLength={30} autoComplete="tel" />
        </Field>
        <Field label="Empresa">
          <input className={controlClass} type="text" id="c-company" name="company" maxLength={80} autoComplete="organization" />
        </Field>
      </div>

      <Field label="Plano de interesse">
        <select className={controlClass} id="c-plan" name="plan" value={plan} onChange={(e) => setPlan(e.target.value)}>
          <option value="nao-sei">Ainda não sei</option>
          {plans.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Mensagem" required>
        <textarea
          className={`${controlClass} min-h-27.5 resize-y`}
          id="c-msg"
          name="message"
          required
          minLength={10}
          maxLength={1000}
          placeholder="Quantas pessoas atendem chamados e como vocês fazem isso hoje?"
        />
      </Field>

      <label className="flex items-start gap-2.5 text-[.88rem] text-ink-2">
        <input type="checkbox" id="c-consent" name="consent" required className="mt-1 flex-none accent-violet" />
        Concordo em ser contatado pelo e-mail e telefone informados.
      </label>

      <Button type="submit" block disabled={sending}>
        {sending ? 'Enviando…' : 'Enviar mensagem'}
      </Button>
      <FormMessage status={status} />
      {demo && <DemoNotice />}
    </form>
  );
}
