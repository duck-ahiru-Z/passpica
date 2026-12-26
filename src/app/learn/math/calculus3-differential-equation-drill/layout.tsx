import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "数学III 微分方程式・初歩計算ドリル | passpica",
  "description": "数学III 微分方程式・初歩計算ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/calculus3-differential-equation-drill"
  },
  "openGraph": {
    "title": "数学III 微分方程式・初歩計算ドリル | passpica",
    "url": "/learn/math/calculus3-differential-equation-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
