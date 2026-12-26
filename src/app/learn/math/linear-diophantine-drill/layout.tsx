import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "1次不定方程式の特殊解 | passpica",
  "description": "1次不定方程式の特殊解を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/linear-diophantine-drill"
  },
  "openGraph": {
    "title": "1次不定方程式の特殊解 | passpica",
    "url": "/learn/math/linear-diophantine-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
