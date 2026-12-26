import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  "title": "媒介変数表示された曲線ビジュアル装置 | passpica",
  "description": "媒介変数表示された曲線ビジュアル装置を大学受験向けの図解・演習で学習できます。",
  "alternates": {
    "canonical": "/learn/math/calculus3-parametric-visual"
  },
  "openGraph": {
    "title": "媒介変数表示された曲線ビジュアル装置 | passpica",
    "url": "/learn/math/calculus3-parametric-visual"
  }
};

export default function Layout({ children }: { children: ReactNode }) { return children; }
