'use client';

import type { ReactNode } from 'react';

interface AdvanceToolGateProps {
  toolSlug: string;
  toolTitle: string;
  children: ReactNode;
}

export function AdvanceToolGate({ children }: AdvanceToolGateProps) {
  return <>{children}</>;
}
