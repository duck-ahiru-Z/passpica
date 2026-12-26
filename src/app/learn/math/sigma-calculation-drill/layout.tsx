import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "Σ（シグマ）の計算 | passpica",
  "description": "Σ（シグマ）の計算を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/sigma-calculation-drill"
  },
  "openGraph": {
    "title": "Σ（シグマ）の計算 | passpica",
    "url": "/learn/math/sigma-calculation-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
