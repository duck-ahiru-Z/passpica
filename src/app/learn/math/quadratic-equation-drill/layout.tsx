import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "二次方程式・解法選択ドリル | passpica",
  "description": "二次方程式・解法選択ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/quadratic-equation-drill"
  },
  "openGraph": {
    "title": "二次方程式・解法選択ドリル | passpica",
    "url": "/learn/math/quadratic-equation-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
