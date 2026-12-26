import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "極限の直感：関数・指数型数列ビジュアル | passpica",
  "description": "極限の直感：関数・指数型数列ビジュアルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/calculus3-limit-visual"
  },
  "openGraph": {
    "title": "極限の直感：関数・指数型数列ビジュアル | passpica",
    "url": "/learn/math/calculus3-limit-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
