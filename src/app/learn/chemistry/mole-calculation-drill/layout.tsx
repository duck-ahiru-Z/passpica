import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "化学 物質量・反応計算ドリル | passpica",
  "description": "化学 物質量・反応計算ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/mole-calculation-drill"
  },
  "openGraph": {
    "title": "化学 物質量・反応計算ドリル | passpica",
    "url": "/learn/chemistry/mole-calculation-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
