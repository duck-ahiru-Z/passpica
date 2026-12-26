import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "解と係数の関係 | passpica",
  "description": "解と係数の関係を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/roots-coefficients-drill"
  },
  "openGraph": {
    "title": "解と係数の関係 | passpica",
    "url": "/learn/math/roots-coefficients-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
