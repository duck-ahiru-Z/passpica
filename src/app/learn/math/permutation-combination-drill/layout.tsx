import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "P と C の単純計算 | passpica",
  "description": "P と C の単純計算を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/permutation-combination-drill"
  },
  "openGraph": {
    "title": "P と C の単純計算 | passpica",
    "url": "/learn/math/permutation-combination-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
