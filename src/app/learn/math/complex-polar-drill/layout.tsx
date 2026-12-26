import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "複素数の極形式変換 | passpica",
  "description": "複素数の極形式変換を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/complex-polar-drill"
  },
  "openGraph": {
    "title": "複素数の極形式変換 | passpica",
    "url": "/learn/math/complex-polar-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
