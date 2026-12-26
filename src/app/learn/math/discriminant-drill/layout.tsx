import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "判別式と共有点の個数ドリル | passpica",
  "description": "判別式と共有点の個数ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/discriminant-drill"
  },
  "openGraph": {
    "title": "判別式と共有点の個数ドリル | passpica",
    "url": "/learn/math/discriminant-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
