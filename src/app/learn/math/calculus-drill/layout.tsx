import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "微積分・面積公式（無限計算ドリル） | passpica",
  "description": "微積分・面積公式（無限計算ドリル）を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/calculus-drill"
  },
  "openGraph": {
    "title": "微積分・面積公式（無限計算ドリル） | passpica",
    "url": "/learn/math/calculus-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
