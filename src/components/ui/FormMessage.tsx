import { cn } from '@/lib/cn';

export interface Status {
  kind: 'idle' | 'sending' | 'ok' | 'err';
  text: string;
}

export const IDLE: Status = { kind: 'idle', text: '' };

export function FormMessage({ status }: { status: Status }) {
  return (
    <p
      role="status"
      className={cn(
        'min-h-[1.4em] text-[.92rem]',
        status.kind === 'ok' && 'font-bold text-ok',
        status.kind === 'err' && 'font-bold text-[#b3261e]',
      )}
    >
      {status.text}
    </p>
  );
}

export function DemoNotice() {
  return (
    <p className="font-mono text-xs text-ink-2">
      Demonstração: nada sai desta página até o back-end ser conectado.
    </p>
  );
}
