import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "化学 結晶格子・計算ドリル | passpica",
  "description": "化学 結晶格子・計算ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/chemistry/crystal-lattice-drill"
  },
  "openGraph": {
    "title": "化学 結晶格子・計算ドリル | passpica",
    "url": "/learn/chemistry/crystal-lattice-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
