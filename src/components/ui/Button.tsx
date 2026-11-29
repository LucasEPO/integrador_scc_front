import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface Style {
  variant?: 'solid' | 'ghost';
  size?: 'md' | 'sm';
  block?: boolean;
  className?: string;
}

export function buttonClasses({ variant = 'solid', size = 'md', block = false, className }: Style = {}) {
  return cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-violet font-bold leading-none no-underline transition duration-200 disabled:cursor-progress disabled:opacity-60',
    size === 'md' ? 'px-[22px] py-[13px] text-[15px]' : 'px-4 py-2.5 text-sm',
    variant === 'solid'
      ? 'bg-violet text-white hover:-translate-y-px hover:border-violet-deep hover:bg-violet-deep'
      : 'bg-transparent text-violet-deep hover:border-violet hover:bg-lilac',
    block && 'w-full',
    className,
  );
}

type ButtonProps = Style &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> & { children: ReactNode };

export function Button({ variant, size, block, className, children, ...rest }: ButtonProps) {
  return (
    <button className={buttonClasses({ variant, size, block, className })} {...rest}>
      {children}
    </button>
  );
}

type ButtonLinkProps = Style &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'> & { href: string; children: ReactNode };

export function ButtonLink({ variant, size, block, className, children, ...rest }: ButtonLinkProps) {
  return (
    <a className={buttonClasses({ variant, size, block, className })} {...rest}>
      {children}
    </a>
  );
}
