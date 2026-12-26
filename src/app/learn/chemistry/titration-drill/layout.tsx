import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "化学 中和滴定・濃度計算ドリル | passpica",
  "description": "化学 中和滴定・濃度計算ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/titration-drill"
  },
  "openGraph": {
    "title": "化学 中和滴定・濃度計算ドリル | passpica",
    "url": "/learn/chemistry/titration-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
