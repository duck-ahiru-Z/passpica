import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "化学 状態図・相変化の判断ドリル | passpica",
  "description": "化学 状態図・相変化の判断ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/phase-diagram-drill"
  },
  "openGraph": {
    "title": "化学 状態図・相変化の判断ドリル | passpica",
    "url": "/learn/chemistry/phase-diagram-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
