import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "2次関数の最大・最小ドリル | passpica",
  "description": "2次関数の最大・最小ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/quadratic-max-min-drill"
  },
  "openGraph": {
    "title": "2次関数の最大・最小ドリル | passpica",
    "url": "/learn/math/quadratic-max-min-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
