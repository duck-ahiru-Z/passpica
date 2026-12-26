import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "因数分解・解法選択ドリル | passpica",
  "description": "因数分解・解法選択ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/factorization-strategy-drill"
  },
  "openGraph": {
    "title": "因数分解・解法選択ドリル | passpica",
    "url": "/learn/math/factorization-strategy-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
