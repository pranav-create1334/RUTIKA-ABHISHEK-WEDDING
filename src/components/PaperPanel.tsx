import type { ReactNode } from 'react';

type PaperPanelProps = {
  children: ReactNode;
  className?: string;
};

export function PaperPanel({ children, className = '' }: PaperPanelProps) {
  return (
    <div className={`paper-grain parchment ${className}`}>{children}</div>
  );
}
