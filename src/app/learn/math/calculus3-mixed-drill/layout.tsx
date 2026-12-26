import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "数学III 総合・解法選択ランダムドリル | passpica",
  "description": "数学III 総合・解法選択ランダムドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/calculus3-mixed-drill"
  },
  "openGraph": {
    "title": "数学III 総合・解法選択ランダムドリル | passpica",
    "url": "/learn/math/calculus3-mixed-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
