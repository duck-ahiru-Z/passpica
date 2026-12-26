import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "対数の底の変換公式と性質 | passpica",
  "description": "対数の底の変換公式と性質を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/logarithm-drill"
  },
  "openGraph": {
    "title": "対数の底の変換公式と性質 | passpica",
    "url": "/learn/math/logarithm-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
