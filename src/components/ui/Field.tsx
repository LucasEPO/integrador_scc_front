import type { ReactNode } from 'react';

export const controlClass = 'w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 py-3 text-ink outline-none transition focus:border-violet focus:ring-4 focus:ring-lilac';

export function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="grid min-w-0 gap-1.5">
      <span className="text-[.9rem] font-bold">
        {label}
        {required && <span className="text-violet"> *</span>}
      </span>
      {children}
    </label>
  );
}

export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] size-px overflow-hidden">
      <label>
        Site
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
