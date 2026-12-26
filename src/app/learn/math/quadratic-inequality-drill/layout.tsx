import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "2次不等式の解ドリル | passpica",
  "description": "2次不等式の解ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/quadratic-inequality-drill"
  },
  "openGraph": {
    "title": "2次不等式の解ドリル | passpica",
    "url": "/learn/math/quadratic-inequality-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
