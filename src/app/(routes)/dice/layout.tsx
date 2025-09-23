import type { ReactNode } from 'react';

export default function DiceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-svh bg-neutral-950 text-neutral-100">
      <div className="max-w-5xl mx-auto px-4 py-6">{children}</div>
    </div>
  );
}


