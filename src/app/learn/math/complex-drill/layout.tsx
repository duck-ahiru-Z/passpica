import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "複素数平面・ド・モアブルの定理ドリル | passpica",
  "description": "複素数平面・ド・モアブルの定理ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/complex-drill"
  },
  "openGraph": {
    "title": "複素数平面・ド・モアブルの定理ドリル | passpica",
    "url": "/learn/math/complex-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
