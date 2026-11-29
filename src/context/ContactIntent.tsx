'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Billing } from '@/types';

interface Intent {
  plan: string;
  billing: Billing;
  nonce: number;
}

interface ContactIntentValue {
  intent: Intent;
  choose: (plan: string, billing: Billing) => void;
}

const Ctx = createContext<ContactIntentValue | null>(null);

export function ContactIntentProvider({ children }: { children: ReactNode }) {
  const [intent, setIntent] = useState<Intent>({ plan: 'nao-sei', billing: 'mensal', nonce: 0 });

  const choose = useCallback((plan: string, billing: Billing) => {
    setIntent((prev) => ({ plan, billing, nonce: prev.nonce + 1 }));
  }, []);

  const value = useMemo(() => ({ intent, choose }), [intent, choose]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useContactIntent() {
  const value = useContext(Ctx);
  if (!value) throw new Error('useContactIntent precisa estar dentro de ContactIntentProvider');
  return value;
}
