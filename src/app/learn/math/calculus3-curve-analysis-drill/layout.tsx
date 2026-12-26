import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "数学III 曲線分析・解法選択ドリル | passpica",
  "description": "数学III 曲線分析・解法選択ドリルを大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/calculus3-curve-analysis-drill"
  },
  "openGraph": {
    "title": "数学III 曲線分析・解法選択ドリル | passpica",
    "url": "/learn/math/calculus3-curve-analysis-drill"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
