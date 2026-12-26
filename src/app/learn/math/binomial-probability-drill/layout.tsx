import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "反復試行の確率 | passpica",
  "description": "反復試行の確率を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/binomial-probability-drill"
  },
  "openGraph": {
    "title": "反復試行の確率 | passpica",
    "url": "/learn/math/binomial-probability-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
